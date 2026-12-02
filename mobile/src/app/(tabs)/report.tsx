import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { Alert, Card, Typography } from "heroui-native";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { createListing as createListingApi, uploadPhoto } from "@/api";
import { Button } from "@/components/button";
import { Chip } from "@/components/chip";
import { TextField } from "@/components/text-field";
import { categories, ListingKind, zones } from "@/domain";
import { useData } from "@/providers/data";

const today = new Date().toISOString().slice(0, 10);

export default function ReportScreen() {
  const { addListing } = useData();
  const [kind, setKind] = useState<ListingKind>("LOST");
  const [category, setCategory] = useState<string>(categories[0]);
  const [zone, setZone] = useState<string>(zones[0]);
  const [title, setTitle] = useState("");
  const [colour, setColour] = useState("");
  const [description, setDescription] = useState("");
  const [privateDetail, setPrivateDetail] = useState("");
  const [photoUri, setPhotoUri] = useState<string>();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function pickPhoto(source: "camera" | "gallery") {
    const permission =
      source === "camera"
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError("Photo access is off. Enable it in Settings, or publish your report without a photo.");
      return;
    }
    const result =
      source === "camera"
        ? await ImagePicker.launchCameraAsync({ quality: 0.8, allowsEditing: true })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            quality: 0.8,
            allowsEditing: true,
          });
    if (!result.canceled) setPhotoUri(result.assets[0]?.uri);
  }

  async function submit() {
    if (!title.trim() || !description.trim() || !colour.trim() || !privateDetail.trim()) {
      setError("Add a title, description, colour, and a private identifying detail.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      const photoUrl = photoUri ? await uploadPhoto(photoUri) : undefined;
      const result = await createListingApi({
        kind,
        category,
        zone,
        date: today,
        colour: colour.trim(),
        title: title.trim(),
        description: description.trim(),
        privateDetail: privateDetail.trim(),
        photoUrl,
      });
      addListing(result.listing, result.matches);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace("/");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not publish the report.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-background"
    >
      <ScrollView
        contentContainerClassName="gap-5 px-5 pb-12 pt-3"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
      >
        <View className="gap-1">
          <Typography className="uppercase tracking-widest text-accent" type="body-xs" weight="bold">
            New report
          </Typography>
          <Typography type="h1" weight="bold">
            Report an item
          </Typography>
          <Typography color="muted" type="body">
            Add the key details so matching stays accurate.
          </Typography>
        </View>

        <Card className="gap-4 rounded-2xl p-4">
          <View className="gap-1">
            <Typography type="h6" weight="bold">1. Report type</Typography>
            <Typography color="muted" type="body-xs">Choose what happened to the item.</Typography>
          </View>
          <View className="flex-row gap-2">
            <Chip
              label="I lost it"
              onPress={() => setKind("LOST")}
              selected={kind === "LOST"}
              selectedColor="warning"
            />
            <Chip
              label="I found it"
              onPress={() => setKind("FOUND")}
              selected={kind === "FOUND"}
              selectedColor="success"
            />
          </View>

          <View className="gap-2 border-t border-border pt-4">
            <Typography weight="semibold" type="body-sm">Category</Typography>
            <ScrollView
              contentContainerClassName="gap-2 pr-4"
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {categories.map((value) => (
                <Chip
                  key={value}
                  label={value}
                  onPress={() => setCategory(value)}
                  selected={category === value}
                />
              ))}
            </ScrollView>
          </View>

          <View className="gap-2">
            <Typography weight="semibold" type="body-sm">Campus zone</Typography>
            <ScrollView
              contentContainerClassName="gap-2 pr-4"
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {zones.map((value) => (
                <Chip
                  key={value}
                  label={value}
                  onPress={() => setZone(value)}
                  selected={zone === value}
                />
              ))}
            </ScrollView>
          </View>
        </Card>

        <Card className="gap-4 rounded-2xl p-4">
          <View className="gap-1">
            <Typography type="h6" weight="bold">2. Item details</Typography>
            <Typography color="muted" type="body-xs">Keep this brief, specific and useful.</Typography>
          </View>
          <TextField
            label="Short title"
            onChangeText={setTitle}
            placeholder="e.g. Black Casio calculator"
            value={title}
          />
          <TextField
            label="Colour"
            onChangeText={setColour}
            placeholder="e.g. Black"
            value={colour}
          />
          <TextField
            hint="Include the brand, marks, stickers or visible damage."
            label="Description"
            multiline
            onChangeText={setDescription}
            placeholder="What does the item look like?"
            value={description}
          />
        </Card>

        <Card className="gap-4 rounded-2xl p-4">
          <View className="gap-1">
            <Typography type="h6" weight="bold">3. Photo and verification</Typography>
            <Typography color="muted" type="body-xs">Optional photo; private detail is for ownership checks.</Typography>
          </View>

          {photoUri ? (
            <View className="gap-3">
              <Image className="h-48 w-full rounded-xl bg-surface-secondary" source={{ uri: photoUri }} />
              <Pressable accessibilityRole="button" onPress={() => setPhotoUri(undefined)}>
                <Typography align="center" className="py-2 text-danger" weight="semibold" type="body-sm">
                  Remove photo
                </Typography>
              </Pressable>
            </View>
          ) : null}

          <View className="gap-2">
            <Button
              label={photoUri ? "Retake photo" : "Take photo"}
              onPress={() => void pickPhoto("camera")}
              variant="secondary"
            />
            <Button
              label="Choose from gallery"
              onPress={() => void pickPhoto("gallery")}
              variant="secondary"
            />
          </View>

          <View className="border-t border-border pt-4">
            <TextField
              hint="Hidden from other users. Required before a claim is finalised."
              label="Private identifying detail"
              onChangeText={setPrivateDetail}
              placeholder="A detail only the genuine owner should know"
              secureTextEntry
              value={privateDetail}
            />
          </View>
        </Card>

        {error ? (
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>{error}</Alert.Title>
            </Alert.Content>
          </Alert>
        ) : null}

        <Button
          disabled={saving}
          label={saving ? "Publishing…" : "Publish report"}
          onPress={() => void submit()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
