import React, { useState } from "react";
import { StyleSheet, Text, View, Button, Dimensions } from "react-native";
import MapView, { Marker, UrlTile } from "react-native-maps";
import * as Location from "expo-location";

type Coordinates = {
  latitude: number;
  longitude: number;
};

export default function App() {
  const [location, setLocation] = useState<Coordinates | null>(null);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Izin lokasi ditolak!");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    const newCoords = {
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    };
    setLocation(newCoords);
  };

  return (
    <View style={styles.container}>
      {/* BAGIAN ATAS: PETA (50% layar) */}
      <View style={styles.mapContainer}>
        {location ? (
          <MapView
            style={styles.map}
            // Gunakan initialRegion agar peta tidak "mental" balik saat state berubah
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            onPress={(e) => setLocation(e.nativeEvent.coordinate)}
          >
            <UrlTile 
              urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
              zIndex={-1} 
            />
            <Marker
              draggable
              coordinate={location}
              onDragEnd={(e) => setLocation(e.nativeEvent.coordinate)}
            />
          </MapView>
        ) : (
          <View style={styles.center}>
            <Text>Tekan tombol di bawah untuk ambil lokasi</Text>
          </View>
        )}
      </View>

      {/* BAGIAN BAWAH: INFO & TOMBOL (50% layar) */}
      <View style={styles.infoContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>Data Koordinat</Text>
          <Text>Latitude: {location ? location.latitude : "-"}</Text>
          <Text>Longitude: {location ? location.longitude : "-"}</Text>
          
          <View style={styles.buttonWrapper}>
            <Button 
                title={location ? "Refresh Location" : "Get Geo Location"} 
                onPress={getLocation} 
                color="#007AFF"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Full screen
    backgroundColor: "#EEE",
  },
  mapContainer: {
    flex: 1, // Mengambil 50% ruang
    backgroundColor: "#DDD",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  infoContainer: {
    flex: 1, // Mengambil 50% ruang sisa
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "white",
    width: "100%",
    padding: 20,
    borderRadius: 15,
    // Shadow agar terlihat terpisah dari background
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  buttonWrapper: {
    marginTop: 20,
  }
});