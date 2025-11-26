import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IoClose } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { GithubIcon } from "lucide-react";
import { Link } from "react-router";

export function LoginForm({ className, ...props }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 w-[350px] mx-auto my-5 bg-pastel-olive rounded-xl relative",
        className
      )}
      {...props}
    >
      <Card className={"border-0"}>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your Apple or Google account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
                <Button
                  variant="outline"
                  className="w-full hover:bg-retro hover:text-white cursor-pointer"
                >
                  <FaFacebook className="text-2xl" />
                  Login with Facebook
                </Button>
                <Button
                  variant="outline"
                  className="w-full hover:bg-retro hover:text-white cursor-pointer"
                >
                  <SiGmail className="text-2xl" />
                  Login with Google
                </Button>
                <Button
                  variant="outline"
                  className="w-full hover:bg-retro hover:text-white cursor-pointer"
                >
                  <GithubIcon className="text-2xl" />
                  Login with GitHub
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="h-px flex-1 bg-dark" />
                <span>Or continue with</span>
                <div className="h-px flex-1 bg-dark" />
              </div>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="s@i3*L#007"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full mx-auto btn-fill text-white"
                >
                  Login
                </Button>
              </div>
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="underline underline-offset-4">
                  Sign up
                </Link>
              </div>
            </div>
          </form>
        </CardContent>
        <div className="text-muted-foreground pb-2 *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
          By clicking continue, you agree to our{" "}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </div>
      </Card>
    </div>
  );
}
