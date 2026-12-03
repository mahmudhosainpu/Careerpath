'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Courses', href: '/courses' },
  { name: 'Career Paths', href: '/careerPath-refactor' },
  { name: 'Features', href: '/feature' },

  { name: 'AI Assessment', href: '/ai-assessment' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState( false )
  const [isScrolled, setIsScrolled] = useState( false )
  const session = useSession()
 

  const handleLogOut = async () => {
    await signOut({redirectTo: "/"})
  }

  useEffect( () => {
    const handleScroll = () => {
      if ( window.scrollY > 10 ) {
        setIsScrolled( true )
      } else {
        setIsScrolled( false )
      }
    }

    handleScroll()

    window.addEventListener( 'scroll', handleScroll )
    return () => window.removeEventListener( 'scroll', handleScroll )
  }, [] )

  const isActive = ( href: string ) => {
    if ( href === '/' ) return pathname === '/'
    return pathname === href || pathname.startsWith( `${href}/` )
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-[#0b0f19]/80 backdrop-blur-md shadow-lg py-0'
        : 'bg-transparent py-4'
        }`}
    >
      <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8 font-open">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
            <span className="sr-only">Your Company</span>
            <svg className="w-8 h-8 text-[#7775D6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-xl font-bold text-white">CareerAI</span>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen( true )}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map( ( item ) => {
            const active = isActive( item.href )
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-xl font-semibold transition-colors ${active ? 'text-blue-400' : 'text-white hover:text-blue-400'
                  }`}
              >
                {item.name}
              </Link>
            )
          } )}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          {session?.data?.user ? <button className='text-md font-semibold 
          text-white cursor-pointer' 
          onClick={handleLogOut}
          >
            sign out
          </button> :  <Link
            href="/login"
            className={`text-md font-semibold transition-colors ${isActive( '/login' ) ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
          >
            Log in <span aria-hidden="true">&rarr;</span>
          </Link>  }
        </div>
      </nav>

      {/* Mobile Navigation */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden"> 
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#0b0f19]/95 backdrop-blur-sm p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2" onClick={() => setMobileMenuOpen( false )}>
              <span className="sr-only">Your Company</span>
              <svg className="w-8 h-8 text-[#7775D6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-xl font-bold text-white">CareerAI</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen( false )}
              className="-m-2.5 rounded-md p-2.5 text-gray-200"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/25 lg:hidden">
              <div className="space-y-2 py-6">
                {navigation.map( ( item ) => {
                  const active = isActive( item.href )
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen( false )}
                      className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold transition-colors ${active ? 'text-blue-400 bg-gray-800/60' : 'text-white hover:bg-gray-800 hover:text-blue-400'
                        }`}
                    >
                      {item.name}
                    </Link>
                  )
                } )}
              </div>
              <div className="py-6">
              {session?.data?.user ? <button className='text-md font-semibold 
          text-white cursor-pointer' 
          onClick={handleLogOut}
          >
            sign out
          </button> :  <Link
            href="/login"
            className={`text-md font-semibold transition-colors ${isActive( '/login' ) ? 'text-blue-400' : 'text-white hover:text-blue-400'
              }`}
          >
            Log in <span aria-hidden="true">&rarr;</span>
          </Link>  }
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}