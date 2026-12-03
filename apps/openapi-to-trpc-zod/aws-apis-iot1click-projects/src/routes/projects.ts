import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateDeviceWithPlacementResponseSchema,
  AttributeValueSchema,
  CreatePlacementResponseSchema,
  CreateProjectResponseSchema,
  DefaultPlacementAttributeMapSchema,
  DeletePlacementResponseSchema,
  DeleteProjectResponseSchema,
  DescribePlacementResponseSchema,
  DescribeProjectResponseSchema,
  DeviceTemplateMapSchema,
  DisassociateDeviceFromPlacementResponseSchema,
  GetDevicesInPlacementResponseSchema,
  ListPlacementsResponseSchema,
  ListProjectsResponseSchema,
  TagValueSchema,
  UpdatePlacementResponseSchema,
  UpdateProjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        deviceTemplateName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        deviceId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
          }),
      }),
    )
    .output(AssociateDeviceWithPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        deviceTemplateName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DisassociateDeviceFromPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacements: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListPlacementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectNamePlacements: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the placement to be created.' }),
        attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the project to create.' }),
        description: z
          .string()
          .min(0)
          .max(500)
          .meta({ description: 'An optional description for the project.' })
          .exactOptional(),
        placementTemplate: z
          .object({
            defaultAttributes: z
              .intersection(
                DefaultPlacementAttributeMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                  }),
              )
              .exactOptional(),
            deviceTemplates: z
              .intersection(
                DeviceTemplateMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object defining the template for a placement.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      z.object({
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribePlacementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      z.object({
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      z.object({
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeletePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        description: z
          .string()
          .min(0)
          .max(500)
          .meta({ description: 'An optional user-defined description for the project.' })
          .exactOptional(),
        placementTemplate: z
          .object({
            defaultAttributes: z
              .intersection(
                DefaultPlacementAttributeMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                  }),
              )
              .exactOptional(),
            deviceTemplates: z
              .intersection(
                DeviceTemplateMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object defining the template for a placement.' })
          .exactOptional(),
      }),
    )
    .output(UpdateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectName: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacementsPlacementNameDevices: t.procedure
    .input(
      z.object({
        projectName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(128),
        placementName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetDevicesInPlacementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
