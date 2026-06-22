import { useEffect, useState, useCallback } from "react";
import type { ProjectInfoResVO } from "@/types/api/api";
import { ProjectLApi } from "@/api/project.api";
import { useMount, useDebounceFn, useMountedState } from "@reactuses/core";

export function useProjectList() {
  const [isLoading, setIsLoading] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [projectList, setProjectList] = useState<ProjectInfoResVO[]>([]);
  const isMounted = useMountedState()

  const fetchProjectList = useCallback(async (projectName?: string) => {
    setIsLoading(true);
    try {
      const res = await ProjectLApi.getProjectList({ projectName });
      if (isMounted()) {
        setProjectList(res.data);
      }
    } catch (error) {
      console.error("获取项目列表失败", error);
      if (isMounted()) {
        setProjectList([])
      }
    } finally {
      if (isMounted()) {
        setIsLoading(false);
      }
    }
  }, [isMounted]);

  const { run: debouncedFetch, cancel } = useDebounceFn(fetchProjectList, 300);

  useMount(() => {
    fetchProjectList();
  });

  useEffect(() => {
    if (!searchKey) return;
    debouncedFetch(searchKey);
    return () => { cancel(); };
  }, [searchKey, debouncedFetch, cancel]);

  return {
    projectList,
    searchKey,
    setSearchKey,
    isLoading,
    fetchProjectList,
  };
}
