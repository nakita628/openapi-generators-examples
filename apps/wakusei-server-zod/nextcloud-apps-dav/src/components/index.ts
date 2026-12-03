import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  dav: z.object({
    chunking: z.string(),
    public_shares_chunking: z.boolean(),
    search_supports_creation_time: z.boolean(),
    search_supports_upload_time: z.boolean(),
    search_supports_last_activity: z.boolean(),
    bulkupload: z.string().exactOptional(),
    'absence-supported': z.boolean().exactOptional(),
    'absence-replacement': z.boolean().exactOptional(),
  }),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>

export const OutOfOfficeDataCommonSchema = z.object({
  userId: z.string(),
  message: z.string(),
  replacementUserId: z.string().nullable(),
  replacementUserDisplayName: z.string().nullable(),
})

export type OutOfOfficeDataCommonSchema = z.infer<typeof OutOfOfficeDataCommonSchema>

export const CurrentOutOfOfficeDataSchema = z.intersection(
  OutOfOfficeDataCommonSchema,
  z.object({
    id: z.string(),
    startDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    endDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    shortMessage: z.string(),
  }),
)

export type CurrentOutOfOfficeDataSchema = z.infer<typeof CurrentOutOfOfficeDataSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const OutOfOfficeDataSchema = z.intersection(
  OutOfOfficeDataCommonSchema,
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    firstDay: z.string(),
    lastDay: z.string(),
    status: z.string(),
  }),
)

export type OutOfOfficeDataSchema = z.infer<typeof OutOfOfficeDataSchema>

export const PendingFederatedCalendarSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  displayName: z.string(),
  color: z.string().nullable(),
  sharedBy: z.string(),
  sharedByDisplayName: z.string(),
  remoteUrl: z.string(),
  permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  components: z.string(),
})

export type PendingFederatedCalendarSchema = z.infer<typeof PendingFederatedCalendarSchema>

export const UpcomingEventSchema = z.object({
  uri: z.string(),
  calendarUri: z.string(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  summary: z.string().nullable(),
  location: z.string().nullable(),
})

export type UpcomingEventSchema = z.infer<typeof UpcomingEventSchema>
