import Image from "next/image";
import { Inter } from 'next/font/google'
import { Button } from "@/components/ui/button";
import Link from "next/link";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
}) 

export default function Home() {
  return (
    <main className={`container ${inter.className} h-screen flex flex-col items-center 
    bg-[url(/assets/Background-dark.png)] bg-cover bg-no-repeat`}>
      
      <div className="flex flex-col justify-center items-center mt-16 gap-6">
        <div className="flex flex-col items-center gap-2">
          <Image 
            src="/assets/avatar.jfif"
            width={112}
            height={112}
            alt="Avatar"
            className="rounded-[50%] border-2 border-gray-400"
          />

          <h3 className=" leading-6 text-white">Patrick-Dev-01</h3>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button className="w-2xs h-14 bg-white-500/5 text-sm border border-white/50 text-white md:w-[540px]">
            <p>Inscreva-se no NLW</p>
          </Button>
          
          <Button className="w-2xs h-14 bg-white-500/5 text-sm border border-white/50 text-white md:w-[540px]">
            <p>Baixe meu e-book</p>
          </Button>
          
          <Button className="w-2xs h-14 bg-white-500/5 text-sm border border-white/50 text-white md:w-[540px]">
            <p>Veja meu portfólio</p>
          </Button>
          <Button className="w-2xs h-14 bg-white-500/5 text-sm border border-white/50 text-white md:w-[540px]">
            <p>Conheça o explorer</p>
          </Button>
        </div>

        <div className="flex flex-1 justify-center mt-4 gap-2">
        <Button asChild>
          <Link href="https://github.com/Patrick-Dev-01" target="_blank">
            <Image 
              src="/assets/Github.svg"
              alt="Github"
              width={24}
              height={24}
            />
          </Link>
        </Button>
        
        <Button asChild>
          <Link href="#">
            <Image 
              src="/assets/Instagram.svg"
              alt="Instagram"
              width={24}
              height={24}
              className="opacity-50"
            />
          </Link>
        </Button>
        
        <Button asChild>
          <Link href="#">
            <Image 
              src="/assets/Youtube.svg"
              alt="Youtube"
              width={24}
              height={24}
              className="opacity-50"
            />
          </Link>
        </Button>
        
        <Button asChild>
          <Link href="https://www.linkedin.com/in/patrick-rodrigues-7a4a19180/" target="_blank">
            <Image 
              src="/assets/Linkedin.svg"
              alt="Linkedin"
              width={24}
              height={24}
            />
          </Link>
        </Button>

        </div>
        
        <div className="mt-4">
          <p className="text-white text-sm-link font-light">Feito com 🤍 pela <span className="underline">Rocketseat</span></p>
        </div>
      </div>
    </main>
  );
}
