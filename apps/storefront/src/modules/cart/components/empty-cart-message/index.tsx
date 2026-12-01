import { Heading, Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <div className="py-24 px-4 flex flex-col justify-center items-center text-center" data-testid="empty-cart-message">
      <Heading
        level="h1"
        className="text-3xl font-normal tracking-tight text-[#1C1917]"
      >
        Your Bag is Empty
      </Heading>
      <Text className="text-sm text-[#57534E] mt-3 mb-8 max-w-md leading-relaxed">
        You don&apos;t have anything in your bag yet. Explore our latest collection to find your next piece.
      </Text>
      <div>
        <InteractiveLink href="/store">Explore Collection</InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage
