import {
  BookCheck,
  Clapperboard,
  HatGlasses,
  Home,
  ListIndentDecrease,
  ListIndentIncrease,
  Projector,
  Rss,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { NavLink } from "react-router";

const PageRootAside = () => {
  const menuList = [
    {
      id: "home",
      name: "主页",
      component: <Home size={18} />,
      to: '/'
    },
    {
      id: "label-tool",
      name: "标注工具",
      component: <Projector size={18} />,
      to: '/label-tool'
    },
    {
      id: "video-mix",
      name: "视频剪辑",
      component: <Clapperboard size={18} />,
      to: '/video-mix'
    },
    {
      id: "doc-editor",
      name: "文档编辑",
      component: <HatGlasses size={18} />,
      to: '/doc-editor'
    },
    {
      id: "flow",
      name: "模型编排",
      component: <BookCheck size={18} />,
      to: '/flow'
    },
    {
      id: "aigc",
      name: "AIGC",
      component: <Rss size={18} />,
      to: '/aigc'
    },
  ];

  const [isExpand, setIsExpand] = useState(true);

  const asideWidth = useMemo(() => (isExpand ? 200 : 50), [isExpand]);
  return (
    <>
      <div
        className="h-full bg-sidebar flex flex-col justify-between transition-transform duration-1000"
        style={{
          width: `${asideWidth}px`,
        }}
      >
        <div className="space-y-2">
          {menuList.map((v, i) => (
            <NavLink to={v.to} key={i}>
              <div className="truncate flex space-x-1.5 h-10 items-center p-3 cursor-pointer hover:bg-sidebar-primary hover:text-text">
                {v.component}
                <span>{isExpand ? v.name : ""}</span>
              </div>
            </NavLink>
          ))}
        </div>
        <div>
          <div className="truncate flex space-x-1.5 h-10 items-center p-3 cursor-pointer hover:bg-sidebar-primary hover:text-text">
            <Wallet size={18} />
            <span>{isExpand ? "账户状态" : ""}</span>
          </div>
          <div className="border-t border-solid border-border">
            <div
              className="truncate flex space-x-1.5 h-10 items-center p-3 cursor-pointer hover:bg-sidebar-primary hover:text-text"
              onClick={() => setIsExpand(!isExpand)}
            >
              {isExpand ? (
                <ListIndentDecrease size={18} />
              ) : (
                <ListIndentIncrease size={18} />
              )}
              <span>{isExpand ? "收起" : ""}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageRootAside;
