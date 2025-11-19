import React from 'react'
import { Page } from 'zmp-ui'
import logoATMT from '../static/images/logo-atmt.png';
import { PageContainer } from '@/components'
import { MerchantLayout, MerchantMenuPage, MerchantTabs } from '@/modules/merchants/components'

export default function MerchantRootPage() {
  return (
<div className="flex flex-col items-center gap-4 mt-4">

    {/* Logo ATMT */}
    <img
        src={logoATMT}
        alt="ATMT Logo"
        style={{ width: '130px', height: '130px', objectFit: 'contain' }}
    />

    {/* Combo 95K */}
    <div className="w-full bg-orange-500 text-white p-4 rounded-2xl shadow-lg">
        <h2 className="text-lg font-bold">🎁 Combo 95K</h2>
        <p>Giặt sấy quần áo (dưới 4kg) + Vệ sinh 1 đôi giày</p>
    </div>

    {/* Combo 90K */}
    <div className="w-full bg-orange-400 text-white p-4 rounded-2xl shadow-lg">
        <h2 className="text-lg font-bold">🔥 Combo 90K</h2>
        <p>Giặt sấy chăn mền (dưới 2kg) + Vệ sinh 1 đôi giày</p>
    </div>

</div>

  )
}
