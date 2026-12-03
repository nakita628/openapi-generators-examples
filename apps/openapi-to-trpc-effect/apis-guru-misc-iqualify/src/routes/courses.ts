import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  UserPermissionSchema,
} from '../components'

const t = initTRPC.create()

export const coursesRouter = t.router({
  getCourses: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CourseResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CourseMetaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdActivations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActivationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentId: Schema.String, category: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseMetaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentId: Schema.String, level: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseMetaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.String,
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseMetaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contentId: Schema.String, topic: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseMetaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoursesRootContentIdPermissionsUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rootContentId: Schema.String,
          userEmail: Schema.String,
          isBuilder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          isReviewer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
