import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NWSConnectDocumentMetadataSchema,
  NWSOfficeIdSchema,
  OfficeHeadlineCollectionSchema,
  OfficeHeadlineSchema,
  OfficeSchema,
  OfficeWeatherStoryCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const officesRouter = t.router({
  getOfficesOfficeId: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefing: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema }))
    .output(NWSConnectDocumentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadLatest: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadBriefingId: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema, briefingId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlinesHeadlineId: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema, headlineId: z.string() }))
    .output(OfficeHeadlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlines: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeHeadlineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstories: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeWeatherStoryCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: t.procedure
    .input(z.object({ officeId: NWSOfficeIdSchema, imageId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
