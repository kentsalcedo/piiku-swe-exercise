import { StyleSheet, Text, View } from "react-native";
import { useState, type PropsWithChildren } from "react";

// You can import supported modules from npm
import { Card as PaperCard } from "react-native-paper";

const Card = PaperCard as React.FC<PropsWithChildren>;

import ExampleComponent from "./components/ExampleComponent";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Review project requirements",
    completed: false,
  },
  {
    id: "2",
    title: "Set up development environment",
    completed: false,
  },
  {
    id: "3",
    title: "Read the Expo documentation",
    completed: true,
  },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Makai Missions</Text>
      <Card>
        <ExampleComponent />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ecf0f1",
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  title: {
    margin: 24,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
});
