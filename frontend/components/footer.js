import Image from "next/image"
import Link from "next/link"
export default function Page() {

  // ---------- Mock data ----------
  const company = {
    name: "บริษัท Example Co., Ltd.",
    lines: [
      "123/45 ถนนเชียงใหม่–ลำพูน",
      "ต.หนองหอย อ.เมืองเชียงใหม่",
      "จังหวัดเชียงใหม่ 50000",
    ],
    phone: "081-234-5678",
    email: "support@example.com",
  }

  const columns = [
    {
      title: "ติดต่อ",
      items: [
        { label: "ติดต่อเรา", href: "/contact" },
        { label: "แจ้งปัญหาการใช้งาน", href: "/support" },
        { label: "ติดตามสถานะคำสั่งซื้อ", href: "/orders" },
        { label: "ร่วมงานกับเรา", href: "/careers" },
      ],
    },
    {
      title: "ข้อมูล",
      items: [
        { label: "วิธีการสั่งซื้อ", href: "/help/how-to-order" },
        { label: "การชำระเงิน", href: "/help/payment" },
        { label: "การจัดส่งสินค้า", href: "/help/shipping" },
        { label: "นโยบายการคืนสินค้า", href: "/help/returns" },
      ],
    },
    {
      title: "เกี่ยวกับเรา",
      items: [
        { label: "เกี่ยวกับบริษัท", href: "/about" },
        { label: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
        { label: "ข้อกำหนดการใช้งาน", href: "/terms" },
        { label: "คำถามที่พบบ่อย", href: "/faq" },
      ],
    },
  ]


  return (
    <footer className="hidden md:block">
      <div className="h-[100%] bg-[#1E3A8A] flex flex-col justify-around items-center gap-16  md:flex-row p-8">
        <div className="flex flex-col justify-center items-center">
          <Image src={"/images/logo2.png"} width={150} height={150} alt="logo" />
          <p className="text-white">
            {company.name}<br />
            {company.lines}<br />
            {company.phone}<br />
            {company.email}<br />
          </p>
        </div>
        <div className="flex flex-col gap-9 text-center md:flex-row">
          {
            columns.map((col, index) => (
              <div key={index}>
                <h2 className="text-white font-light">{col.title}</h2>
                <ul>
                  {
                    col.items.map((i, index) => (
                      <li key={index} className="text-white">
                        <Link href={i.href}>{ i.label }</Link>
                      </li>
                    ))
                  }
                </ul>
              </div>
            ))
          }
        </div>
      </div>
    </footer>
  )
}