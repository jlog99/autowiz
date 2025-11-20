export interface VehicleForm {
	purchaseMethod: PurchaseMethod;
	budget: number;
	usageType: UsageType[];
	roadType: RoadType;
	annualMileage: AnnualMileage;
	fuelType: FuelType;
	ulezRequired: boolean;
	transmissionType: TransmissionType;
	numberOfSeats: number;
	loadSpace: boolean;
	mostImportantFactor: VehicleTrait | null;
	leastImportantFactor: VehicleTrait | null;
	maintenanceType: MaintenanceType;
	driverExperience: DriverExperience;
	ownershipDuration: OwnershipDuration | null;
	email: string;
}

export enum PurchaseMethod {
	Buy = "buy",
	Finance = "finance",
	Lease = "lease",
}
export enum UsageType {
	DailyCommuting = "daily commuting",
	FamilyTransport = "family transport",
	WeekendFun = "weekend fun",
	WorkVehicle = "work vehicle",
	OffRoading = "off roading",
}
export enum RoadType {
	City = "city",
	Motorway = "motorway",
	Mix = "motorway & city",
}
export enum AnnualMileage {
	upTo5000 = "<=5000",
	between5001To15000 = "5001-15000",
	greaterThan15000 = ">15000",
}
export enum FuelType {
	Petrol = "petrol",
	Diesel = "diesel",
	HybridPHEV = "hybrid/PHEV",
	Electric = "electric",
	NoPreference = "no preference",
}
export enum TransmissionType {
	Automatic = "automatic",
	Manual = "manual",
	NoPreference = "no preference",
}
export enum VehicleTrait {
	Performance = "performance",
	Comfort = "comfort",
	TechFeatures = "tech & Features",
	Value = "value",
	Aesthetics = "aesthetics",
	Reliability = "reliability",
}
export enum MaintenanceType {
	Owner = "owner",
	Professional = "professional",
	Mix = "owner & professional",
}
export enum DriverExperience {
	New = "new",
	Experienced = "experienced",
}
export enum OwnershipDuration {
	upTo12Months = "<=12",
	between12And48Months = "12-48",
	greaterThan48Months = ">48",
}

export type FormStep = keyof VehicleForm;

export const INITIAL_FORM_DATA: VehicleForm = {
	purchaseMethod: PurchaseMethod.Buy,
	budget: 0,
	usageType: [],
	roadType: RoadType.Mix,
	annualMileage: AnnualMileage.upTo5000,
	fuelType: FuelType.Petrol,
	ulezRequired: false,
	transmissionType: TransmissionType.NoPreference,
	numberOfSeats: 4,
	loadSpace: false,
	mostImportantFactor: null,
	leastImportantFactor: null,
	maintenanceType: MaintenanceType.Professional,
	driverExperience: DriverExperience.Experienced,
	ownershipDuration: null,
	email: "",
};
