'use client'

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react'

interface ListItemProps {
    image: string;
    name: string;
    href: string;
}

const ListItem = ({image, name, href}: ListItemProps) => {
    const routes = useRouter()

    const handleClick = () => {
        // Add authentication before push
        routes.push(href);
    }
  return (
    <button className='relative group flex items-center rounded-md overflow-hidden gap-x-4 bg-neutral-100/10 hover:bg-neutral-100/20 transition pr-4'>
      <div className='relative min-h-[64px] min-w-[64px]'>
        <Image src={image} className='object-cover' alt='image' width={69} height={69} />
      </div>
      <p className='font-medium truncate py-5'>
        {name}
      </p>
    </button>
  )
}

export default ListItem
