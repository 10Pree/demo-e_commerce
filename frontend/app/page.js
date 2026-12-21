"use client";
import SwiperContainer from "@/components/Swiper";
import Link from "next/link";
import Image from 'next/image'
import Header from "@/components/header";
import Footer from "@/components/footer"
import { useEffect, useState } from "react";
import axios from "axios";

export default function Page() {
  const [productsPopularity, setProductsPopularity] = useState([])
  const [salePriceProductsLine, setsalePriceProductsLine] = useState([])
  const [productsBanners, setProductsBanners] = useState([])

  const urlBanner = [
    {
      url: "/product/all/apple"
    },
    {
      url: "/product/all/sony"
    },
    {
      url: "/product/all/samsung"
    }
  ]

  useEffect(() => {
    const getproductsPopularity = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/product/public/popularity`)
        setProductsPopularity(res.data.data)
      } catch (error) {
        console.log(error)
      }
    }
    const getsalePriceProductsLine = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/discount/product/sale/price/line`)
        setsalePriceProductsLine(res.data.data)
      } catch (error) {
        console.log(error)
      }
    }
    const getProductsBanners = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/banner`)
        setProductsBanners(res.data.data)
      } catch (error) {
        console.log(error)
      }
    }
    getProductsBanners()
    getsalePriceProductsLine()
    getproductsPopularity()
  }, [])

  return (
    <div className=" w-full min-h-screen bg-[#F3F4F6]">
      <Header />
      <section className=" my-8">
        <SwiperContainer />
      </section>
      <section className=" my-8">
        <div className="flex my-8 mx-0 md:mx-32 justify-between">
          <div className="flex">
            <h1 className="text-2xl text-[#111827] font-bold">สินค้ายอดนิยม</h1>
            <Image width="40" height="40" src={"/icons/icons8-trending-96-c111827.png"} alt="icon" />
          </div>
          <Link href={"/product"} className="text-[#1E3A8A] font-bold  hover:text-[#2563EB]">ดูทั้งหมด</Link>
        </div>
        <div className=" flex justify-center items-center">
          <div className=" grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-12 mx-2 md:mx-0">
            {
              productsPopularity.map((p, index) => (
                <Link key={index} href={`/product/${p.p_code}`} className="w-full h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group ">
                  <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 duration-300 ease-in">
                    <Image className="object-contain" src={`${process.env.NEXT_PUBLIC_API_URL + p.image_url}`} fill alt="image product" />
                  </div>
                  <div className="p-3 flex flex-col gap-1 text-[#111827]">
                    <span className="font-bold line-clamp-1">{p.p_name}</span>
                    <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">{p.p_details}</p>
                    <div className="font-bold text-2xl text-end text-[#1E3A8A]">{p.p_price}฿</div>
                  </div>
                </Link>
              ))
            }
          </div>
        </div>
      </section>
      <section className="w-full py-6 px-4 bg-[#1E3A8A] my-8 flex justify-start items-center md:justify-center gap-8 overflow-x-auto">
        {
          salePriceProductsLine && salePriceProductsLine.length > 0 && (
            salePriceProductsLine.map((p) => (
              <div key={p.id} className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group  ">
                <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
                  <Image className="object-contain" src={"/images/iphone-card-40-17pro.png"} fill alt="image product" />
                </div>
                <div className="p-3 flex flex-col gap-1 text-[#111827]">
                  <span className="font-bold line-clamp-1">{p.p_name}</span>
                  <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">{p.p_details}</p>
                  <div className="font-bold text-2xl text-end text-[#1E3A8A]">{p.sale_price}฿</div>
                </div>
              </div>
            ))
          )
        }
        {/* <div className="min-w-[243px] h-[265px] bg-[#FACC15] rounded-2xl flex flex-col justify-center items-center gap-2 mr-16">
          <div className="relative w-[166px] h-[133px] bg-[#D9D9D9]">
            <Image className="object-contain" src={"/images/a.png"} fill alt="image" />
          </div>
          <div className="flex flex-col leading-1.5">
            <span className="text-2xl font-bold text-[#F97316]">99฿</span>
            <span className="text-end text-white line-through">199฿</span>
          </div>
          <button className="w-[100px] h-[30px] bg-[#F97316] text-white rounded-[8px] cursor-pointer mt-2">ซื้อ</button>
        </div>
        <div className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group  ">
          <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
            <Image className="object-contain" src={"/images/iphone-card-40-17pro.png"} fill alt="image product" />
          </div>
          <div className="p-3 flex flex-col gap-1 text-[#111827]">
            <span className="font-bold line-clamp-1">IPHONE 17 Pro</span>
            <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">ชิป A19 Pro พร้อม GPU แบบ 6-core ระบายความร้อนด้วยไอระเหย เพื่อความเร็วสุดขั้ว</p>
            <div className="font-bold text-2xl text-end text-[#1E3A8A]">1999฿</div>
          </div>
        </div>
        <div className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group ">
          <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
            <Image className="object-contain" src={"/images/iphone-card-40-17pro.png"} fill alt="image product" />
          </div>
          <div className="p-3 flex flex-col gap-1 text-[#111827]">
            <span className="font-bold line-clamp-1">IPHONE 17 Pro</span>
            <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">ชิป A19 Pro พร้อม GPU แบบ 6-core ระบายความร้อนด้วยไอระเหย เพื่อความเร็วสุดขั้ว</p>
            <div className="font-bold text-2xl text-end text-[#1E3A8A]">1999฿</div>
          </div>
        </div>
        <div className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group ">
          <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
            <Image className="object-contain" src={"/images/iphone-card-40-17pro.png"} fill alt="image product" />
          </div>
          <div className="p-3 flex flex-col gap-1 text-[#111827]">
            <span className="font-bold line-clamp-1">IPHONE 17 Pro</span>
            <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">ชิป A19 Pro พร้อม GPU แบบ 6-core ระบายความร้อนด้วยไอระเหย เพื่อความเร็วสุดขั้ว</p>
            <div className="font-bold text-2xl text-end text-[#1E3A8A]">1999฿</div>
          </div>
        </div>
        <div className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group ">
          <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
            <Image className="object-contain" src={"/images/iphone-card-40-17pro.png"} fill alt="image product" />
          </div>
          <div className="p-3 flex flex-col gap-1 text-[#111827]">
            <span className="font-bold line-clamp-1">IPHONE 17 Pro</span>
            <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">ชิป A19 Pro พร้อม GPU แบบ 6-core ระบายความร้อนด้วยไอระเหย เพื่อความเร็วสุดขั้ว</p>
            <div className="font-bold text-2xl text-end text-[#1E3A8A]">1999฿</div>
          </div>
        </div> */}
      </section>
      <section className="h-[1000px] md:h-[500px] flex flex-col justify-center items-center gap-16 md:gap-8 md:flex-row">
        <Link href={urlBanner[0].url} className=" group w-[350px] md:w-[450px] h-[260px]  flex flex-col justify-center items-center bg-[#F3F4F6] shadow-lg border border-gray-300 rounded-[8px] hover:bg-[#1E3A8A] duration-300 ease-in ">
          <Image className="mt-8  group-hover:invert" src={"/images/apple_logo.png"} width={200} height={200} alt="image" />
          <Image className=" mt-10" src={"/images/b2a01456b47f9c24a30087980101be2c.png"} width={350} height={150} alt="image" />
        </Link>
        <Link href={urlBanner[1].url} className=" group w-[350px] md:w-[450px] h-[260px]  flex flex-col justify-center items-center bg-[#F3F4F6] shadow-lg border border-gray-300 rounded-[8px] hover:bg-[#1E3A8A] duration-300 ease-in">
          <Image className="mt-18 group-hover:invert" src={"/images/sony_logo.png"} width={200} height={200} alt="image" />
          <Image className=" mt-18" src={"/images/sony_bg.png"} width={350} height={150} alt="image" />
        </Link>
        <Link href={urlBanner[2].url} className=" group w-[350px] md:w-[450px] h-[260px]  flex flex-col justify-center items-center bg-[#F3F4F6] shadow-lg border border-gray-300 rounded-[8px] hover:bg-[#1E3A8A] duration-300 ease-in">
          <Image className="mt-8 block group-hover:hidden" src={"/images/samsung-removebg.png"} width={200} height={200} alt="image" />
          <Image className="mt-8 hidden group-hover:block" src={"/images/samsung-w-removebg.png"} width={200} height={200} alt="image" />
          <Image className=" mt-4" src={"/images/samsung_bg.png"} width={350} height={150} alt="image" />
        </Link>
      </section>
      <Footer />
    </div>
  );
}
