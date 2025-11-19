export enum QuoteStatus {
  SUBMITTED = '접수완료',
  REVIEWING = '검토중',
  QUOTED = '견적발송',
  IN_PRODUCTION = '제작중',
  SHIPPED = '배송완료',
  REJECTED = '반려됨'
}

export enum ManufacturingType {
  CNC = 'CNC 가공',
  PRINTING_3D = '3D 프린팅',
  SHEET_METAL = '판금 가공',
  INJECTION_MOLDING = '사출 성형',
  OTHER = '기타'
}

export interface QuoteRequest {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  projectTitle: string;
  description: string;
  manufacturingType: ManufacturingType;
  material: string;
  quantity: number;
  files: string[]; // Placeholders for file names
  status: QuoteStatus;
  createdAt: string;
  aiSummary?: string; // AI Generated summary
  estimatedPriceRange?: string; // AI Suggested range (mock)
}

export interface NavItem {
  label: string;
  id: string;
}