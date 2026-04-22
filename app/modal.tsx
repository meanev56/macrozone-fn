import { ThemedView } from "@/components/themed-view";
import { StyleSheet, Text } from "react-native";

export default function Index() {
  return (
    <ThemedView
      style={styles.container}
    >
      
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
