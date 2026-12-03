import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefing: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema }))
    .output(NWSConnectDocumentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadLatest: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadBriefingId: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema, briefingId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlinesHeadlineId: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema, headlineId: v.string() }))
    .output(OfficeHeadlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlines: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeHeadlineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstories: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema }))
    .output(OfficeWeatherStoryCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: t.procedure
    .input(v.object({ officeId: NWSOfficeIdSchema, imageId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
