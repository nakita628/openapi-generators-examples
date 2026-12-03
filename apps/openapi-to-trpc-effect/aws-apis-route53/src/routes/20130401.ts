import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const _20130401Router = t.router({
  post20130401KeysigningkeyHostedZoneIdNameActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HostedZoneId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAssociatevpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CidrCollectionId: Schema.String.check(
            Schema.isPattern(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
          ),
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxresults: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CidrCollectionId: Schema.String.check(
            Schema.isPattern(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CidrCollectionId: Schema.String.check(
            Schema.isPattern(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdRrset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TagsResourceTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceType: Schema.Literals(['healthcheck', 'hostedzone']),
          ResourceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceType: Schema.Literals(['healthcheck', 'hostedzone']),
          ResourceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Cidrcollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxresults: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Cidrcollection: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Healthcheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Healthcheck: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Hostedzone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
          delegationsetid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          MaxItems: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Hostedzone: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Keysigningkey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Queryloggingconfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostedzoneid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxresults: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Queryloggingconfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Delegationset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Delegationset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicyinstance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401TrafficpolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxresults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401KeysigningkeyHostedZoneIdNameDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HostedZoneId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HealthCheckId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HealthcheckHealthCheckId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HealthCheckId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HealthcheckHealthCheckId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HealthCheckId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HostedzoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401KeysigningkeyHostedZoneIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HostedZoneId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401QueryloggingconfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401QueryloggingconfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401DelegationsetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401DelegationsetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          Version: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          Version: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          Version: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyinstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyinstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDeauthorizevpcassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisableDnssec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisassociatevpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdEnableDnssec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401AccountlimitType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.Literals([
            'MAX_HEALTH_CHECKS_BY_OWNER',
            'MAX_HOSTED_ZONES_BY_OWNER',
            'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
            'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
            'MAX_TRAFFIC_POLICIES_BY_OWNER',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ChangeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 6500, {
              expected: 'a string of at most 6500 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Checkeripranges: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzoneIdDnssec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continentcode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ),
          ),
          countrycode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ),
          ),
          subdivisioncode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 3, {
                expected: 'a string of at most 3 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Healthcheckcount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HealthcheckHealthCheckIdLastfailurereason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HealthCheckId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HealthCheckId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzonelimitIdType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.Literals(['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE']),
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ReusabledelegationsetlimitIdType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.Literal('MAX_ZONES_BY_REUSABLE_DELEGATION_SET'),
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstancecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401CidrcollectionCidrCollectionIdCidrblocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CidrCollectionId: Schema.String.check(
            Schema.isPattern(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
          ),
          location: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9A-Za-z_\-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxresults: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startcontinentcode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ),
          ),
          startcountrycode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ),
          ),
          startsubdivisioncode: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 3, {
                expected: 'a string of at most 3 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonesbyname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dnsname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          hostedzoneid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzonesbyvpcVpcidVpcregion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vpcid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: '(Private hosted zones only) The ID of an Amazon VPC. ' }),
          vpcregion: Schema.Literals([
            'us-east-1',
            'us-east-2',
            'us-west-1',
            'us-west-2',
            'eu-west-1',
            'eu-west-2',
            'eu-west-3',
            'eu-central-1',
            'eu-central-2',
            'ap-east-1',
            'me-south-1',
            'us-gov-west-1',
            'us-gov-east-1',
            'us-iso-east-1',
            'us-iso-west-1',
            'us-isob-east-1',
            'me-central-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ap-southeast-3',
            'ap-south-1',
            'ap-south-2',
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-northeast-3',
            'eu-north-1',
            'sa-east-1',
            'ca-central-1',
            'cn-north-1',
            'af-south-1',
            'eu-south-1',
            'eu-south-2',
            'ap-southeast-4',
            'il-central-1',
          ]),
          maxitems: Schema.optionalKey(Schema.String),
          nexttoken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdRrset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'SOA',
              'A',
              'TXT',
              'NS',
              'CNAME',
              'MX',
              'NAPTR',
              'PTR',
              'SRV',
              'SPF',
              'AAAA',
              'CAA',
              'DS',
            ]),
          ),
          identifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          StartRecordName: Schema.optionalKey(Schema.String),
          StartRecordType: Schema.optionalKey(Schema.String),
          StartRecordIdentifier: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ResourceType: Schema.Literals(['healthcheck', 'hostedzone']) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trafficpolicyid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostedzoneid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          trafficpolicyinstancename: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          trafficpolicyinstancetype: Schema.optionalKey(
            Schema.Literals([
              'SOA',
              'A',
              'TXT',
              'NS',
              'CNAME',
              'MX',
              'NAPTR',
              'PTR',
              'SRV',
              'SPF',
              'AAAA',
              'CAA',
              'DS',
            ]),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesHostedzoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          trafficpolicyinstancename: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          trafficpolicyinstancetype: Schema.optionalKey(
            Schema.Literals([
              'SOA',
              'A',
              'TXT',
              'NS',
              'CNAME',
              'MX',
              'NAPTR',
              'PTR',
              'SRV',
              'SPF',
              'AAAA',
              'CAA',
              'DS',
            ]),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesTrafficpolicyIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          version: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
          hostedzoneid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          trafficpolicyinstancename: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          trafficpolicyinstancetype: Schema.optionalKey(
            Schema.Literals([
              'SOA',
              'A',
              'TXT',
              'NS',
              'CNAME',
              'MX',
              'NAPTR',
              'PTR',
              'SRV',
              'SPF',
              'AAAA',
              'CAA',
              'DS',
            ]),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpoliciesIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          trafficpolicyversion: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4, {
                expected: 'a string of at most 4 characters',
              }),
            ),
          ),
          maxitems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TestdnsanswerHostedzoneidRecordnameRecordtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostedzoneid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          recordname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
          recordtype: Schema.Literals([
            'SOA',
            'A',
            'TXT',
            'NS',
            'CNAME',
            'MX',
            'NAPTR',
            'PTR',
            'SRV',
            'SPF',
            'AAAA',
            'CAA',
            'DS',
          ]),
          resolverip: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
              ),
              Schema.makeFilter((input) => [...input].length <= 45, {
                expected: 'a string of at most 45 characters',
              }),
            ),
          ),
          edns0clientsubnetip: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
              ),
              Schema.makeFilter((input) => [...input].length <= 45, {
                expected: 'a string of at most 45 characters',
              }),
            ),
          ),
          edns0clientsubnetmask: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 3, {
                expected: 'a string of at most 3 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
