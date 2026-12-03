import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })))
    .output(Schema.toStandardSchemaV1(OfficeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })))
    .output(Schema.toStandardSchemaV1(NWSConnectDocumentMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadLatest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadBriefingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, briefingId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlinesHeadlineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, headlineId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeHeadlineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })))
    .output(Schema.toStandardSchemaV1(OfficeHeadlineCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ officeId: NWSOfficeIdSchema })))
    .output(Schema.toStandardSchemaV1(OfficeWeatherStoryCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ officeId: NWSOfficeIdSchema, imageId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
