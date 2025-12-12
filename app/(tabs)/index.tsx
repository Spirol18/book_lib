import { Box, Button, ButtonText, Center, Heading, Text } from '@gluestack-ui/themed';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <Center flex={1} bg="$backgroundLight0">
      <Box p="$4" maxWidth="$96">
        <Heading size="xl" mb="$4">Welcome to Book Lib</Heading>
        <Text mb="$4">
          Your personal library manager. Keep track of your reading list and discover new books.
        </Text>
        <Link href="/explore" asChild>
          <Button>
            <ButtonText>Go to Library</ButtonText>
          </Button>
        </Link>
      </Box>
    </Center>
  );
}
