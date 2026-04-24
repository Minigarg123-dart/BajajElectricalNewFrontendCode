export type RetailerRecord = {
  id?: number;
  retailer_name: string;
  city: string;
  zone: string;
  state: string;
  fmr_final_pct: string;
  fmr_score_band: string;
  final_environment_cluster: string;
  industry_category?: string;
  bajaj_potential?: string;
  bajaj_potential_tier?: string;
  fmr_opportunity_type: string;
  submitted_by: string;
  timestamp: string;
  [key: string]: any;
};
