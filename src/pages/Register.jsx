import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IoClose } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { GithubIcon } from "lucide-react";
import { Link } from "react-router";

export default function RegisterForm({ className, ...props }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 mt-20 w-[350px] md:w-[450px] mx-auto my-5 bg-pastel-olive rounded-xl relative",
        className
      )}
      {...props}
    >
      <Card className={"border-0"}>
        <CardHeader className="text-center">
          <h1 className="text-retro font-bold text-3xl md:text-5xl">Auth</h1>
          <CardTitle className="text-xl">Create an account</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid gap-6">
              <div className="grid gap-6">
                <div className="flex md:flex-row flex-col justify-between gap-2">
                  <div className="grid col-16 md:col-8 gap-3">
                    <Label htmlFor="fname">First Name</Label>
                    <Input
                      id="fname"
                      type="text"
                      placeholder="Mahim"
                      required
                    />
                  </div>
                  <div className="grid col-16 md:col-8 gap-3">
                    <Label htmlFor="lname">Last Name</Label>
                    <Input
                      id="lname"
                      type="text"
                      placeholder="Dewan"
                      required
                    />
                  </div>
                </div>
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
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="s@i3*L#007"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                  </div>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="s@i3*L#007"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full mx-auto btn-fill text-white"
                >
                  Resister
                </Button>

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
              </div>
              <div className="text-center text-sm">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="underline underline-offset-4 cursor-pointer"
                >
                  Login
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
