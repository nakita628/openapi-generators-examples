import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  ExtendedUserSchema,
  LimitSearchFilterSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
  UserListSchema,
  UserNoIdSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminUsersAdd: t.procedure
    .input(Schema.toStandardSchemaV1(UserNoIdSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersEditUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, body: UserSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersDeleteUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/admin/users/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.output(Schema.toStandardSchemaV1(UserListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminUsersViewUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(ExtendedUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganisationsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(OrganisationNoIdSchema))
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOrganisationsEditOrganisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
          name: Schema.optionalKey(OrganisationNameSchema),
          type: Schema.optionalKey(OrganisationTypeSchema),
          nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sector: Schema.optionalKey(Schema.NullOr(Schema.String)),
          contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          local: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          restricted_to_domain: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganisationsDeleteOrganisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Organisation deleted'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/admin/organisations/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          id: Schema.optionalKey(LogIdSchema),
          title: Schema.optionalKey(LogTitleSchema),
          created: Schema.optionalKey(
            Schema.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          ),
          model: Schema.optionalKey(ModelNameSchema),
          model_id: Schema.optionalKey(ModelIdSchema),
          action: Schema.optionalKey(LogActionTypeSchema),
          user_id: Schema.optionalKey(UserIdSchema),
          change: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log change property',
              jsonSchemaExamples: ['%name () => (ORGNAME)%'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          org: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log organisation name property',
              jsonSchemaExamples: ['ORG_%'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log change property',
              jsonSchemaExamples: ['%updated by User%'],
            }),
          ),
          ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Text search for log ip property' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ Log: Schema.optionalKey(LogSchema) })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
