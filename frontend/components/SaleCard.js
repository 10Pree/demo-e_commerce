import Image from "next/image";
import Link from "next/link";

export default function SaleCard({ p, featured = false }) {
    if (!p) return null
    const original = Number(p.original_price)
    const sale = Number(p.sale_price)
    const percent = Number(p.discount_percent)
    const saved = sale - percent

    return (
        <Link href={`/product/${p.p_code}`}>
            {featured ? (
                <div className="min-w-[243px] h-[265px]  bg-[#FACC15] transition delay-200 hover:bg-[#ffd21c]  hover:w-[260px] hover:h-[280px] hover:r rounded-2xl flex flex-col justify-center items-center gap-2 mr-16">
                    <div className="relative w-[166px] h-[133px]">
                        <Image className="object-contain" src={`${process.env.NEXT_PUBLIC_API_URL}${p.image_url}`} fill alt="image" />
                    </div>
                    <div className="flex flex-col leading-1.5">
                        <span className="text-2xl font-bold text-[#F97316]">{sale}฿</span>
                        <span className="text-end text-white line-through">{original}฿</span>
                    </div>
                    <button className="w-[100px] h-[30px] bg-[#F97316] text-white rounded-[8px] cursor-pointer mt-2">ซื้อ</button>
                </div>
            ) : (
                <div className="min-w-[230px] h-[300px] md:w-[230px] md:h-[300px] shadow-2xl rounded-xl bg-white cursor-pointer border border-gray-300 group  ">
                    <div className=" relative bg-[#F3F4F6] h-36 w-full flex justify-center items-center rounded-t-xl group-hover:bg-gray-200 transition-colors">
                        <Image className="object-contain" src={`${process.env.NEXT_PUBLIC_API_URL}${p.image_url}`} fill alt="image product" />
                    </div>
                    <div className="p-3 flex flex-col gap-1 text-[#111827]">
                        <span className="font-bold line-clamp-1">{p.p_name}</span>
                        <p className=" font-light text-gray-500 w-full h-full line-clamp-2 md:line-clamp-3">{p.p_details}</p>
                        <div className="font-bold text-2xl text-end text-[#1E3A8A]">{original}฿</div>
                    </div>
                </div>
            )
            }
        </Link>
    )
}