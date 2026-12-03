import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      deviceTemplateName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      deviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        ),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      deviceTemplateName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the placement to be created.'),
      'attributes?': type({ '[string]': AttributeValueSchema }).describe(
        'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
      ),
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
    type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the project to create.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('An optional description for the project.'),
      'placementTemplate?': type({
        'defaultAttributes?': type(DefaultPlacementAttributeMapSchema).and(
          type('unknown').describe(
            'The default attributes (key/value pairs) to be applied to all placements using this template.',
          ),
        ),
        'deviceTemplates?': type(DeviceTemplateMapSchema).and(
          type('unknown').describe(
            'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
          ),
        ),
      }).describe('An object defining the template for a placement.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      ),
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
    type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'attributes?': type({ '[string]': AttributeValueSchema }).describe(
        'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
      ),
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
    type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('An optional user-defined description for the project.'),
      'placementTemplate?': type({
        'defaultAttributes?': type(DefaultPlacementAttributeMapSchema).and(
          type('unknown').describe(
            'The default attributes (key/value pairs) to be applied to all placements using this template.',
          ),
        ),
        'deviceTemplates?': type(DeviceTemplateMapSchema).and(
          type('unknown').describe(
            'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
          ),
        ),
      }).describe('An object defining the template for a placement.'),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetDevicesInPlacementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
