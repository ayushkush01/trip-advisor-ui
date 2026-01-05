import React from 'react'
import { Box, Link, Icon, Text, Image, Tag, TagLabel, SimpleGrid, Divider, VStack, HStack } from '@chakra-ui/react'
import { RiHome2Fill } from 'react-icons/ri'
import { ChevronRightIcon } from '@chakra-ui/icons'

const Hotel = () => {
  const place = {
    name: "Civic Greens Stay",
    area: "Jayanagar, Bengaluru",
    hero: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
    rating: 4.6,
    context: "Quiet block with tree cover. Walkable to metro. No loud nightlife around.",
    tags: ["Safe", "Budget", "Work-friendly", "Couple-friendly"],
    thingsToKnow: {
      pros: ["Staff known to help with late check-ins", "Soft lighting in corridors", "Shared workspace seats by the courtyard"],
      cons: ["Limited parking on weekends", "No lift to the top floor rooms"],
      safety: ["Streetlights stay on till 1 AM", "Neighborhood watch active", "Front desk keeps visitor log"]
    },
    reviews: [
      { id: 1, tag: "Couple", note: "Stayed calm even on a Friday. Desk helped with late dinner suggestions." },
      { id: 2, tag: "Solo", note: "WiFi held up for calls. Staff let me keep a quiet desk till 8pm." },
      { id: 3, tag: "Work-friendly", note: "Courtyard tables are shaded. Good coffee nearby at 120." }
    ]
  }

  const renderStars = (value) => "".repeat(Math.round(value)).padEnd(5, "")

  return (
    <Box>
      <Box w={["90%", "90%", "84%"]} m="auto" pt="20px">
        <Box display="flex" gap="5px" alignItems="center">
          <Link mt="3px" href="/"><Icon color="#c99111" as={RiHome2Fill} /></Link>
          <Icon color="#c99111" as={ChevronRightIcon} />
          <Link fontWeight="600" href="/hotel" fontSize="14px">Stay</Link>
        </Box>
      </Box>

      <Box
        w="90%"
        m="40px auto 0"
        borderRadius="22px"
        overflow="hidden"
        position="relative"
        boxShadow="md"
      >
        <Image src={place.hero} alt={place.name} w="100%" h={["260px", "360px"]} objectFit="cover" />
        <Box
          position="absolute"
          bottom="16px"
          left="16px"
          bg="rgba(255,255,255,0.9)"
          p="16px"
          borderRadius="18px"
          maxW="520px"
        >
          <Text fontWeight="800" fontSize={["24px", "30px"]}>{place.name}</Text>
          <Text color="var(--abee-subtle)" fontSize="sm">{place.area}</Text>
          <HStack spacing="10px" mt="10px">
            <Text fontWeight="800" color="#c99111">{renderStars(place.rating)}</Text>
            <Text fontSize="sm" color="var(--abee-subtle)">{place.rating.toFixed(1)}  trusted</Text>
          </HStack>
          <Text mt="10px" fontSize="sm">{place.context}</Text>
          <HStack spacing="8px" mt="12px" wrap="wrap">
            {place.tags.map((tag) => (
              <Tag
                key={tag}
                size="sm"
                borderRadius="12px"
                bg="#fff7e6"
                color="#4a3215"
                border="1px solid var(--abee-accent)"
                px="8px"
              >
                <TagLabel fontWeight="700">{tag}</TagLabel>
              </Tag>
            ))}
          </HStack>
        </Box>
      </Box>

      <Box w="90%" m="auto" mt="32px" display="grid" gridTemplateColumns={["1fr", "2fr 1fr"]} gap="22px">
        <Box bg="var(--abee-surface)" p="18px" borderRadius="18px" border="1px solid var(--abee-border)" boxShadow="sm">
          <Text fontWeight="800" fontSize="20px" mb="10px">Things to know</Text>
          <SimpleGrid columns={[1, 3]} spacing="12px">
            <Box>
              <Text fontWeight="700" color="#1f2933">Pros</Text>
              {place.thingsToKnow.pros.map((item) => (
                <Text key={item} fontSize="sm" color="var(--abee-subtle)" mt="6px"> {item}</Text>
              ))}
            </Box>
            <Box>
              <Text fontWeight="700" color="#1f2933">Cons</Text>
              {place.thingsToKnow.cons.map((item) => (
                <Text key={item} fontSize="sm" color="var(--abee-subtle)" mt="6px"> {item}</Text>
              ))}
            </Box>
            <Box>
              <Text fontWeight="700" color="#1f2933">Safety notes</Text>
              {place.thingsToKnow.safety.map((item) => (
                <Text key={item} fontSize="sm" color="var(--abee-subtle)" mt="6px"> {item}</Text>
              ))}
            </Box>
          </SimpleGrid>
        </Box>

        <Box bg="#fff7e6" p="18px" borderRadius="18px" border="1px solid var(--abee-border)" boxShadow="sm">
          <Text fontWeight="800" fontSize="20px">Pulse</Text>
          <Text fontSize="sm" color="var(--abee-subtle)" mt="6px">
            Check-in after 2pm. Quiet hours start 10pm. Staff can arrange safe cabs till midnight.
          </Text>
          <Divider my="12px" />
          <VStack align="stretch" spacing="10px">
            {place.reviews.map((review) => (
              <Box key={review.id} bg="var(--abee-surface)" p="10px" borderRadius="12px" border="1px solid var(--abee-border)">
                <HStack justifyContent="space-between">
                  <Tag
                    size="sm"
                    borderRadius="12px"
                    bg="#fff7e6"
                    color="#4a3215"
                    border="1px solid var(--abee-accent)"
                  >
                    <TagLabel fontWeight="700">{review.tag}</TagLabel>
                  </Tag>
                  <Text color="#c99111" fontWeight="700"></Text>
                </HStack>
                <Text fontSize="sm" color="var(--abee-text)" mt="6px">
                  {review.note}
                </Text>
              </Box>
            ))}
          </VStack>
        </Box>
      </Box>
    </Box>
  )
}

export default Hotel
