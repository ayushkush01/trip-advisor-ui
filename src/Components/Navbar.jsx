import { Box, Link, Text, Button, HStack, Badge, Image } from "@chakra-ui/react";
import { useEffect, useState } from "react";

function Navbar() {
  const [isscroll, setisscroll] = useState(false);

  function isScrolling() {
    setisscroll(window.scrollY > 80);
  }

  useEffect(() => {
    window.addEventListener("scroll", isScrolling);
    return () => {
      window.removeEventListener("scroll", isScrolling);
    };
  }, []);

  return (
    <Box
      w="full"
      boxShadow={isscroll ? "md" : "sm"}
      position="fixed"
      bg="var(--abee-surface)"
      zIndex={2}
      borderBottom="1px solid var(--abee-border)"
      p="4px 0px"
    >
      <Box
        h="70px"
        w="90%"
        m="auto"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        <Link href="/" display="flex" alignItems="center" gap="10px">
          <Image src="/logo.svg" alt="AreaBee logo" boxSize="42px" borderRadius="12px" />
          <Box textAlign="left">
            <Text fontWeight="800" fontSize="xl" letterSpacing="-0.5px">
              AreaBee
            </Text>
            <Text fontSize="xs" color="var(--abee-subtle)">
              Local places, honestly shared
            </Text>
          </Box>
        </Link>

        <HStack spacing="24px" alignItems="center">
          <Link fontWeight="600" fontSize="md" href="#discover">
            Discover
          </Link>
          <Link fontWeight="600" fontSize="md" href="#map">
            Map
          </Link>
          <Badge
            colorScheme="yellow"
            bg="var(--abee-accent)"
            color="#1f2933"
            borderRadius="12px"
            px="12px"
            py="7px"
            fontWeight="700"
          >
            Calm mode
          </Badge>
          <Button
            variant="outline"
            borderColor="var(--abee-border)"
            color="var(--abee-text)"
            bg="var(--abee-surface)"
            borderRadius="16px"
            px="16px"
            _hover={{ bg: "#fff7e6", borderColor: "var(--abee-accent)" }}
          >
            Share your experience
          </Button>
        </HStack>
      </Box>
    </Box>
  );
}

export default Navbar;