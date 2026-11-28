# 🛰️ VITB WiFi Radar — Live Tactical Campus Heatmap

A real-time, crowd-sourced WiFi signal and latency heatmap built for the VIT Bhopal campus.

## Key Features
1. **Geo-Calibrated Campus Mapping:** Maps exact GPS coordinates for 23 VIT Bhopal buildings (Academic Blocks, Girls & Boys Hostels, Messes, and Commons) over live satellite and street layers.
2. **PUBG-Style Tactical Zone Indexing:**
   - **Safe Zone (Cyan, `20+ Mbps` & `<=150 ms`):** Strong router coverage and low ping.
   - **Shrink Zone (Amber, `7–20 Mbps` & `<=250 ms`):** Moderate throughput with edge-of-corridor drop-off.
   - **Red Zone (Crimson, `<7 Mbps` or `>150–250 ms`):** Pulsing bombardment alert indicating severe congestion or packet delay.
3. **Side-by-Side Router Calibration Stage:** Displays building satellite/floorplan images alongside the live map, allowing click-to-calibrate placement of the physical WiFi router and scaling its coverage circle dynamically by speed and latency.
4. **Per-Device & Block SSID Telemetry:** Assigns an anonymous `DEV-XXXXX` fingerprint per device via `localStorage` and streams live updates across all clients using Supabase Realtime.