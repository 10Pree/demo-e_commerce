import Image from "next/image";

export default function SaleCard() {
    return (
        <>
            {
                <div className="min-w-[243px] h-[265px] bg-[#FACC15] rounded-2xl flex flex-col justify-center items-center gap-2 mr-16">
                    <div className="relative w-[166px] h-[133px] bg-[#D9D9D9]">
                        <Image className="object-contain" src={"/images/a.png"} fill alt="image" />
                    </div>
                    <div className="flex flex-col leading-1.5">
                        <span className="text-2xl font-bold text-[#F97316]">99฿</span>
                        <span className="text-end text-white line-through">199฿</span>
                    </div>
                    <button className="w-[100px] h-[30px] bg-[#F97316] text-white rounded-[8px] cursor-pointer mt-2">ซื้อ</button>
                </div>
            }
        </>
    )
}