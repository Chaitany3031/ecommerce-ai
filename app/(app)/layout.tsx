import React from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import { SanityLive } from '@/sanity/lib/live'
import { CartStoreProvider } from '@/lib/store/cart-store-provider'
import { Toaster } from '@/components/ui/sonner'
import { Header } from '@/components/Header'
import { ChatStoreProvider } from '@/lib/store/chat-store-provider'
import { CartSheet } from '@/components/CartSheet'
// import { SanityApp } from '@sanity/sdk-react'
// import SanityAppProvider from '@/components/SanityAppProvider'

// const config = {
//   projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
//   dataset:process.env.NEXT_PUBLIC_SANITY_DATASET,
//   apiVersion:process.env.NEXT_PUBLIC_SANITY_API_VERSION,
//   useCdn:true
// }
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <ClerkProvider>
      {/* <SanityAppProvider> */}
      <CartStoreProvider>
        <ChatStoreProvider>
        <Header/>
        <main>{children}</main>
        <CartSheet/>
        <Toaster position='bottom-center'/>
        <SanityLive />
        </ChatStoreProvider>
      </CartStoreProvider>
      {/* </SanityAppProvider> */}
    </ClerkProvider>
  )
}

export default Layout