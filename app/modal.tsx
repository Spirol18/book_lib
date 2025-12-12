import { Center, Heading, Text } from '@gluestack-ui/themed';
import { Link } from 'expo-router';

export default function ModalScreen() {
  return (
    <Center flex={1} p="$4">
      <Heading size="xl" mb="$4">This is a modal</Heading>
      <Link href="/" dismissTo>
        <Text color="$primary500" underline>Go to home screen</Text>
      </Link>
    </Center>
  );
}
