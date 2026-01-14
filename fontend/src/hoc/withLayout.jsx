import { AuthStatusContextProvider } from '@/hook/AuthStatusContext'
import Header from '@/pages/partials/Header'
import React from 'react'

export default function withLayout(WrappedComponent) {
  return function LayoutWrapper(props) {
    return (
        <div>
            <Header />
            <main>
                <AuthStatusContextProvider>
                    <WrappedComponent {...props} />
                </AuthStatusContextProvider>
            </main>
        </div>
    )
  }
}
