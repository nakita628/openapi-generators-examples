import { os } from '@orpc/server'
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

export const putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateName = os
  .route({
    method: 'PUT',
    path: '/projects/{projectName}/placements/{placementName}/devices/{deviceTemplateName}',
    description: 'Associates a physical device with a placement.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateName = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectName}/placements/{placementName}/devices/{deviceTemplateName}',
    description: 'Removes a physical device from a placement.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectNamePlacements = os
  .route({
    method: 'GET',
    path: '/projects/{projectName}/placements',
    description: 'Lists the placement(s) of a project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      projectName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(128),
      nextToken: z.string().min(1).max(1024).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListPlacementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectNamePlacements = os
  .route({
    method: 'POST',
    path: '/projects/{projectName}/placements',
    description: 'Creates an empty placement.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    description:
      'Lists the AWS IoT 1-Click project(s) associated with your AWS account and region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().min(1).max(1024).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    description:
      'Creates an empty project with a placement template. A project contains zero or more placements that adhere to the placement template defined in the project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectNamePlacementsPlacementName = os
  .route({
    method: 'GET',
    path: '/projects/{projectName}/placements/{placementName}',
    description: 'Describes a placement in a project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectNamePlacementsPlacementName = os
  .route({
    method: 'PUT',
    path: '/projects/{projectName}/placements/{placementName}',
    description:
      'Updates a placement with the given attributes. To clear an attribute, pass an empty value (i.e., "").',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectNamePlacementsPlacementName = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectName}/placements/{placementName}',
    description:
      '<p>Deletes a placement. To delete a placement, it must not have any devices associated with it.</p> <note> <p>When you delete a placement, all associated data becomes irretrievable.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectName = os
  .route({
    method: 'GET',
    path: '/projects/{projectName}',
    description: 'Returns an object describing a project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectName = os
  .route({
    method: 'PUT',
    path: '/projects/{projectName}',
    description:
      'Updates a project associated with your AWS account and region. With the exception of device template names, you can pass just the values that need to be updated because the update request will change only the values that are provided. To clear a value, pass the empty string (i.e., <code>""</code>).',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectName = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectName}',
    description:
      '<p>Deletes a project. To delete a project, it must not have any placements associated with it.</p> <note> <p>When you delete a project, all associated data becomes irretrievable.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectNamePlacementsPlacementNameDevices = os
  .route({
    method: 'GET',
    path: '/projects/{projectName}/placements/{placementName}/devices',
    description: 'Returns an object enumerating the devices in a placement.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
