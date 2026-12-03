import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachThingPrincipalResponseSchema,
  AttributesSchema,
  CreateThingResponseSchema,
  DeleteThingResponseSchema,
  DescribeJobExecutionResponseSchema,
  DescribeThingResponseSchema,
  DetachThingPrincipalResponseSchema,
  DetailsValueSchema,
  FlagSchema,
  ListJobExecutionsForThingResponseSchema,
  ListThingGroupsForThingResponseSchema,
  ListThingPrincipalsResponseSchema,
  ListThingsResponseSchema,
  RegisterThingResponseSchema,
  UpdateThingResponseSchema,
  ValueSchema,
} from '../components'

const t = initTRPC.create()

export const thingsRouter = t.router({
  putThingsThingNamePrincipalsXAmznPrincipal: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(AttachThingPrincipalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingsThingNamePrincipalsXAmznPrincipal: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DetachThingPrincipalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingsThingNameJobsJobIdCancel: t.procedure
    .input(
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        force: z.boolean().exactOptional(),
        expectedVersion: z
          .int()
          .meta({
            description:
              '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
          })
          .exactOptional(),
        statusDetails: z
          .record(z.string(), DetailsValueSchema)
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingsThingName: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingsThingName: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing type associated with the new thing.' })
          .exactOptional(),
        attributePayload: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  }),
              )
              .exactOptional(),
            merge: z
              .intersection(
                FlagSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The attribute payload.' })
          .exactOptional(),
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the billing group the thing will be added to.' })
          .exactOptional(),
      }),
    )
    .output(CreateThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingsThingName: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
      }),
    )
    .output(DeleteThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThingsThingName: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing type.' })
          .exactOptional(),
        attributePayload: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  }),
              )
              .exactOptional(),
            merge: z
              .intersection(
                FlagSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The attribute payload.' })
          .exactOptional(),
        expectedVersion: z
          .int()
          .meta({
            description:
              'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
          })
          .exactOptional(),
        removeThingType: z
          .boolean()
          .meta({
            description:
              'Remove a thing type association. If <b>true</b>, the association is removed.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumber: t.procedure
    .input(
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        executionNumber: z.int(),
        force: z.boolean().exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingsThingNameJobsJobId: t.procedure
    .input(
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        executionNumber: z.int().exactOptional(),
      }),
    )
    .output(DescribeJobExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingsThingNameJobs: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        status: z
          .enum([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ])
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(ListJobExecutionsForThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingsThingNameThingGroups: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListThingGroupsForThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingsThingNamePrincipals: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(ListThingPrincipalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThings: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        attributeName: z
          .string()
          .regex(/[a-zA-Z0-9_.,@\/:#-]+/)
          .max(128)
          .exactOptional(),
        attributeValue: z
          .string()
          .regex(/[a-zA-Z0-9_.,@\/:#-]*/)
          .max(800)
          .exactOptional(),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        usePrefixAttributeValue: z.boolean().exactOptional(),
      }),
    )
    .output(ListThingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThings: t.procedure
    .input(
      z.object({
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({
            description:
              'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
          }),
        parameters: z
          .record(z.string(), ValueSchema)
          .meta({
            description:
              'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
          })
          .exactOptional(),
      }),
    )
    .output(RegisterThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
