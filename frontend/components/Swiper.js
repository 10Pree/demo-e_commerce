"use client"
import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css';

export default function SwiperContainer() {
    const [showImages, setShowImages] = useState([])
    const dataImages = [
        {
            url: "/images/ChatGPT Image 27 ก.ย. 2568 15_59_55.png"
        },
                {
            url: "/images/ChatGPT Image 27 ก.ย. 2568 15_59_55.png"
        },
                {
            url: "/images/ChatGPT Image 27 ก.ย. 2568 15_59_55.png"
        }
    ]
    
    useEffect(()=> {
        const getImages = async() => {
            try{
                const res = await axios.get('')
                setShowImages(res.data.data)
            }catch(error){
                console.log(error)
            }
        }
        getImages()
    }, [])

    return (
        <div className='px-2 md:px-0'>
            <Swiper
                className="w-full h-[350px]"
                modules={[Autoplay]}
                loop={true}
                autoplay={{
                    delay: 3500,                 // หน่วงเวลาก่อนเลื่อน (มิลลิวินาที)
                    disableOnInteraction: false, // ผู้ใช้ลากแล้ว ยังให้เล่นต่อเอง
                    pauseOnMouseEnter: true,     // เอาเมาส์วางทับแล้วหยุดชั่วคราว
                }}
                spaceBetween={16}
                slidesPerView='auto'
                centeredSlides={false}

            >
                {
                    dataImages.map((i, index)=> (
                <SwiperSlide key={index} className='!w-full !h-full md:!w-[820px]'>
                    <div className='h-full w-full flex items-center justify-center'>
                        <Image className='!w-full !h-full rounded-[8px]' src={i.url} width={100} height={100} alt='Image' />
                    </div>
                </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    )
}