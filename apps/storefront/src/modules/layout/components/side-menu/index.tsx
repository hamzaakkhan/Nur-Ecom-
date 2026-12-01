"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import { Fragment } from "react"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"
import { Menu, Sparkles } from "lucide-react"

const FashionCategories = [
  { name: "Home", href: "/" },
  { name: "Shop All", href: "/store" },
  { name: "New Arrivals", href: "/store" },
  { name: "Dresses & Gowns", href: "/store" },
  { name: "Trousers & Tailoring", href: "/store" },
  { name: "Atelier Collections", href: "/store" },
  { name: "My Account", href: "/account" },
  { name: "Shopping Bag", href: "/cart" },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center gap-2 transition-all ease-out duration-200 focus:outline-none text-nur-charcoal/80 hover:text-nur-rose-dark uppercase text-xs tracking-[0.2em] font-medium"
                >
                  <Menu className="w-4 h-4 text-nur-charcoal" />
                  <span className="hidden sm:inline">Menu</span>
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-nur-charcoal/40 backdrop-blur-sm pointer-events-auto transition-opacity"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-300"
                enterFrom="-translate-x-full opacity-0"
                enterTo="translate-x-0 opacity-100"
                leave="transition ease-in duration-200"
                leaveFrom="translate-x-0 opacity-100"
                leaveTo="-translate-x-full opacity-0"
              >
                <PopoverPanel className="fixed inset-y-0 left-0 w-full sm:w-[380px] max-w-full z-[51] text-sm text-nur-charcoal shadow-2xl">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-nur-ivory border-r border-nur-border justify-between p-8 overflow-y-auto"
                  >
                    <div>
                      {/* Top bar in drawer */}
                      <div className="flex items-center justify-between pb-6 border-b border-nur-border">
                        <div className="flex flex-col">
                          <span className="font-serif text-2xl tracking-[0.2em] font-semibold uppercase text-nur-charcoal">
                            Nùr
                          </span>
                          <span className="text-[9px] uppercase tracking-[0.25em] text-nur-muted">
                            Haute Femininity
                          </span>
                        </div>
                        <button
                          data-testid="close-menu-button"
                          onClick={close}
                          aria-label="Close menu"
                          className="p-2 rounded-full hover:bg-nur-blush text-nur-charcoal transition-colors"
                        >
                          <XMark />
                        </button>
                      </div>

                      {/* Navigation links */}
                      <ul className="flex flex-col gap-4 items-start justify-start mt-8">
                        {FashionCategories.map((item) => {
                          return (
                            <li key={item.name} className="w-full">
                              <LocalizedClientLink
                                href={item.href}
                                className="font-serif text-2xl leading-relaxed text-nur-charcoal hover:text-nur-rose-dark transition-colors duration-150 flex items-center justify-between group"
                                onClick={close}
                              >
                                <span>{item.name}</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-sans text-nur-rose uppercase tracking-widest">
                                  Explore
                                </span>
                              </LocalizedClientLink>
                            </li>
                          )
                        })}
                      </ul>
                    </div>

                    {/* Bottom region & locale selector */}
                    <div className="flex flex-col gap-y-4 pt-8 border-t border-nur-border mt-8">
                      <div className="flex items-center gap-2 text-nur-rose-dark text-[11px] uppercase tracking-widest font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Curated Worldwide</span>
                      </div>

                      {!!locales?.length && (
                        <div
                          className="flex justify-between items-center py-2 px-3 bg-nur-blush/60 rounded-md"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150 text-nur-charcoal",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}

                      <div
                        className="flex justify-between items-center py-2 px-3 bg-nur-blush/60 rounded-md"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150 text-nur-charcoal",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>

                      <Text className="flex justify-between text-[11px] text-nur-muted pt-2">
                        © {new Date().getFullYear()} Nùr Couture. All rights reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
