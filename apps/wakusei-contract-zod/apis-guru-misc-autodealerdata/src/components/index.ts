import * as z from 'zod'

export const BasicModelStatsSchema = z.object({
  average: z.number(),
  median: z.number(),
  name: z.string(),
  pVariance: z.number(),
  stdDev: z.number(),
})

export type BasicModelStatsSchema = z.infer<typeof BasicModelStatsSchema>

export const BasicModelStatsRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(BasicModelStatsSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BasicModelStatsRespSchema = z.infer<typeof BasicModelStatsRespSchema>

export const BooleanRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.boolean(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BooleanRespSchema = z.infer<typeof BooleanRespSchema>

export const BrandRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(z.string()),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BrandRespSchema = z.infer<typeof BrandRespSchema>

export const BucketEntrySchema = z.object({
  bucket: z.number(),
  modelName: z.string(),
  percentOfMarket: z.number(),
})

export type BucketEntrySchema = z.infer<typeof BucketEntrySchema>

export const BucketRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(BucketEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type BucketRespSchema = z.infer<typeof BucketRespSchema>

export const DealershipDataSchema = z.object({
  address: z.string(),
  dealerName: z.string(),
  ids: z.array(z.int()),
  state: z.string(),
  zipCode: z.int(),
})

export type DealershipDataSchema = z.infer<typeof DealershipDataSchema>

export const DealershipDataPaginatedSchema = z.object({
  dealers: z.array(DealershipDataSchema),
  maxPages: z.int(),
  page: z.int(),
})

export type DealershipDataPaginatedSchema = z.infer<typeof DealershipDataPaginatedSchema>

export const DealershipDataPaginatedRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: DealershipDataPaginatedSchema,
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type DealershipDataPaginatedRespSchema = z.infer<typeof DealershipDataPaginatedRespSchema>

export const DealershipDataRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(DealershipDataSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type DealershipDataRespSchema = z.infer<typeof DealershipDataRespSchema>

export const EndpointListSchema = z.object({
  endPoints: z.array(z.string()).default(['*']).exactOptional(),
})

export type EndpointListSchema = z.infer<typeof EndpointListSchema>

export const GenericResponseSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.any().exactOptional(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type GenericResponseSchema = z.infer<typeof GenericResponseSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationErrorSchema = z.infer<typeof HTTPValidationErrorSchema>

export const VehHistorySchema = z.object({
  dealerName: z.string(),
  firstSeen: z.iso.date(),
  lastSeen: z.iso.date(),
  miles: z.int(),
  new: z.boolean(),
  price: z.number(),
  state: z.string(),
  zip: z.int(),
})

export type VehHistorySchema = z.infer<typeof VehHistorySchema>

export const VehHistoryDataSchema = z.object({ data: z.array(VehHistorySchema), vin: z.string() })

export type VehHistoryDataSchema = z.infer<typeof VehHistoryDataSchema>

export const HistoryRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: VehHistoryDataSchema,
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type HistoryRespSchema = z.infer<typeof HistoryRespSchema>

export const JSONWebTokenSchema = z.object({
  createdOn: z.int().exactOptional(),
  expires: z.int().exactOptional(),
  token: z.string(),
})

export type JSONWebTokenSchema = z.infer<typeof JSONWebTokenSchema>

export const ListingSchema = z.object({
  askPrice: z.number(),
  brandName: z.string(),
  color: z.string().exactOptional(),
  dealerID: z.int(),
  firstSeen: z.iso.date(),
  interiorColor: z.string().exactOptional(),
  isNew: z.boolean(),
  lastSeen: z.iso.date(),
  mileage: z.number().default(0).exactOptional(),
  modelName: z.string(),
  msrp: z.number(),
  vin: z.string(),
  vinDecode: z.object({}).default({}).exactOptional(),
  year: z.number(),
})

export type ListingSchema = z.infer<typeof ListingSchema>

export const ListingRespPaginatedSchema = z.object({
  listings: z.array(ListingSchema),
  maxPages: z.int(),
  page: z.int(),
})

export type ListingRespPaginatedSchema = z.infer<typeof ListingRespPaginatedSchema>

export const ListingRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: ListingRespPaginatedSchema,
  endDate: z.iso.date().exactOptional(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
  startDate: z.iso.date().exactOptional(),
})

export type ListingRespSchema = z.infer<typeof ListingRespSchema>

export const ModelDictSchema = z.object({ modelName: z.string() })

export type ModelDictSchema = z.infer<typeof ModelDictSchema>

export const ModelRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(ModelDictSchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type ModelRespSchema = z.infer<typeof ModelRespSchema>

export const ModelYearDistEntrySchema = z.object({
  brandName: z.string(),
  modelName: z.string(),
  percentOfMarket: z.number(),
  year: z.int(),
})

export type ModelYearDistEntrySchema = z.infer<typeof ModelYearDistEntrySchema>

export const ModelYearDistRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(ModelYearDistEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type ModelYearDistRespSchema = z.infer<typeof ModelYearDistRespSchema>

export const RegionRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(z.string()),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type RegionRespSchema = z.infer<typeof RegionRespSchema>

export const SimilarSalePriceDataSchema = z.object({
  daysBack: z.int(),
  mileCount: z.int(),
  milesAvg: z.number(),
  milesStdDev: z.number(),
  newCount: z.int(),
  newSaleAvg: z.number(),
  newSaleStdDev: z.number(),
  usedCount: z.int(),
  usedSaleAvg: z.number(),
  usedSaleStdDev: z.number(),
})

export type SimilarSalePriceDataSchema = z.infer<typeof SimilarSalePriceDataSchema>

export const SimilarSalePriceRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: SimilarSalePriceDataSchema,
  endDate: z.iso.date(),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
  startDate: z.iso.date(),
})

export type SimilarSalePriceRespSchema = z.infer<typeof SimilarSalePriceRespSchema>

export const SubUserJSONWebTokenSchema = z.object({
  createdOn: z.int().exactOptional(),
  domain: z.string(),
  endPoints: z.array(z.string()).default(['*']).exactOptional(),
  expires: z.int().exactOptional(),
  token: z.string(),
  uuid: z.string(),
})

export type SubUserJSONWebTokenSchema = z.infer<typeof SubUserJSONWebTokenSchema>

export const TopModelEntrySchema = z.object({
  brandMarketShare: z.number(),
  brandName: z.string(),
  modelName: z.string(),
  percentOfBrandSales: z.number(),
  percentOfTopSales: z.number(),
})

export type TopModelEntrySchema = z.infer<typeof TopModelEntrySchema>

export const TopModelRespSchema = z.object({
  brandName: z.string().exactOptional(),
  cacheTimeLimit: z.int().default(600).exactOptional(),
  condition: z.string().exactOptional(),
  data: z.array(TopModelEntrySchema),
  modelName: z.string().exactOptional(),
  msg: z.string().exactOptional(),
  regionName: z.string().exactOptional(),
})

export type TopModelRespSchema = z.infer<typeof TopModelRespSchema>
