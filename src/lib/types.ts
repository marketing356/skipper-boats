export interface BoatListing {
  id: string
  asset_id: string | null
  seller_id: string
  title: string
  description: string | null
  asking_price: number | null
  location_city: string | null
  location_state: string | null
  status: string
  featured: boolean
  view_count: number
  created_at: string
  sold_at: string | null
  photos: ListingPhoto[]
  // Vessel specs from marina_assets (joined)
  make: string | null
  model: string | null
  year: number | null
  length_ft: number | null
  beam_ft: number | null
  draft_ft: number | null
  engine_count: number | null
  engine_make: string | null
  engine_model: string | null
  horsepower_per_engine: number | null
  fuel_type: string | null
  hull_material: string | null
  asset_type: string | null
}

export interface ListingPhoto {
  id: string
  listing_id: string
  url: string
  sort_order: number
  is_hero: boolean
}

export interface BoatListingRow {
  id: string
  asset_id: string | null
  seller_id: string
  title: string
  description: string | null
  asking_price: number | null
  location_city: string | null
  location_state: string | null
  status: string
  featured: boolean
  view_count: number
  created_at: string
  updated_at: string
  sold_at: string | null
  listing_photos: ListingPhoto[]
  marina_assets: MarinaAssetRow | null
}

export interface MarinaAssetRow {
  make: string | null
  model: string | null
  year: number | null
  length_ft: number | null
  beam_ft: number | null
  draft_ft: number | null
  engine_count: number | null
  engine_make: string | null
  engine_model: string | null
  horsepower_per_engine: number | null
  fuel_type: string | null
  hull_material: string | null
  asset_type: string | null
}
