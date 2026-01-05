import { Box, Image, Tag, TagLabel, Text, HStack } from "@chakra-ui/react";

function Hometwo() {
  const data = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=80",
      name: "The Old Courtyard",
      area: "Fort, Mumbai",
      rating: 4.7,
      tags: ["Safe", "Budget", "Couple-friendly"],
      context: "Calm cafe lane, great for unhurried chats."
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
      name: "Palm Walk Promenade",
      area: "Candolim, Goa",
      rating: 4.5,
      tags: ["Safe", "Work-friendly"],
      context: "Breezy stretch with shaded benches and Wi‑Fi spots."
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1469796466635-455ede028aca?auto=format&fit=crop&w=600&q=80",
      name: "Hillside Library Deck",
      area: "Mussoorie",
      rating: 4.8,
      tags: ["Quiet", "Solo-ready", "Safe"],
      context: "Sunlit reading corner overlooking pines."
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80",
      name: "Riverstone Path",
      area: "Alleppey",
      rating: 4.4,
      tags: ["Budget", "Family"],
      context: "Early-morning walk, gentle crowd, clean banks."
    },
    {
      id: 5,
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      name: "Civic Greens",
      area: "Jayanagar, Bengaluru",
      rating: 4.6,
      tags: ["Safe", "Work-friendly", "Couple-friendly"],
      context: "Open lawns, soft lights, no pushy vendors."
    },
    {
      id: 6,
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
      name: "Terracotta Courtyard",
      area: "Pondicherry",
      rating: 4.3,
      tags: ["Budget", "Quiet"],
      context: "Courtyard cafes with breezy seating and local art."
    }
  ];

  const renderStars = (value) => "★".repeat(Math.round(value)).padEnd(5, "☆");

  return (
    <Box w="90%" m="auto" textAlign="left" mt="50px">
      <Text fontWeight="800" fontSize="28px">
        Trusted spots near you
      </Text>
      <Text fontSize="md" color="var(--abee-subtle)" mt="4px">
        Quick reads. One line of context. Nothing salesy.
      </Text>
      <Box
        display="grid"
        gridTemplateColumns={["1fr", "1fr 1fr", "repeat(3, 1fr)"]}
        gap="18px"
        mt="18px"
      >
        {data.map((place) => (
          <Box
            key={place.id}
            bg="var(--abee-surface)"
            borderRadius="18px"
            overflow="hidden"
            border="1px solid var(--abee-border)"
            boxShadow="sm"
          >
            <Image src={place.img} alt={place.name} h="170px" w="100%" objectFit="cover" />
            <Box p="14px" textAlign="left">
              <Text fontWeight="800" fontSize="lg">
                {place.name}
              </Text>
              <Text color="var(--abee-subtle)" fontSize="sm">
                {place.area}
              </Text>
              <HStack spacing="8px" mt="10px">
                <Text fontWeight="700" color="#c99111">
                  {renderStars(place.rating)}
                </Text>
                <Text fontSize="sm" color="var(--abee-subtle)">
                  {place.rating.toFixed(1)} · trusted
                </Text>
              </HStack>
              <HStack spacing="8px" mt="10px" wrap="wrap">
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
              <Text mt="10px" fontSize="sm" color="var(--abee-text)">
                {place.context}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Hometwo;