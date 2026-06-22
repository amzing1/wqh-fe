import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import * as Z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthApi } from "@/api";
import { useLocalStorage } from "@reactuses/core";
import { useNavigate } from "react-router";

const formSchema = Z.object({
  phone: Z.string().length(11, '长度11'),
  password: Z.string().min(4, '最小长度为4'),
});

type FormType = Z.infer<typeof formSchema>;

const LoginPage = () => {
  const [, setToken] = useLocalStorage('AIGC_TOKEN', '')
  const navigate = useNavigate()

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  async function handleSubmit(form: FormType) {
    const res = await AuthApi.login(form)
    console.log(res.data.token)
    setToken(res.data.token)
    navigate('/')
  }
  return (
    <>
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-100">
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <FieldGroup>
              <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="phone-input">手机号</FieldLabel>
                    <Input
                      {...field}
                      id="phone-input"
                      className="w-50"
                      placeholder="手机号"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              ></Controller>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password-input">密码</FieldLabel>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      id="password-input"
                      className="w-50"
                      placeholder="密码"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              ></Controller>

              <Field orientation="horizontal">
                <Button type="submit" className="w-full">
                  登录
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
