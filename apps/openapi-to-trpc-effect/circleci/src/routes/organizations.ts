import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          name: Schema.String.annotate({ description: 'Name of the group' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description to describe the group' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            message: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Group deleted.')),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['message'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdUsageExportJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          }),
          end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          }),
          shared_org_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Additional shared org IDs to to include data for in the generated usage export.',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageExportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdUsageExportJobUsageExportJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          usage_export_job_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsageExportJobStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
