import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        deviceTemplateName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        deviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
          ),
        ),
      }),
    )
    .output(AssociateDeviceWithPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        deviceTemplateName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DisassociateDeviceFromPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacements: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListPlacementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectNamePlacements: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        placementName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the placement to be created.'),
        ),
        attributes: v.optional(
          v.pipe(
            v.record(v.string(), AttributeValueSchema),
            v.description(
              'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
            ),
          ),
        ),
      }),
    )
    .output(CreatePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the project to create.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('An optional description for the project.'),
          ),
        ),
        placementTemplate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAttributes: v.intersect([
                  DefaultPlacementAttributeMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                    ),
                  ),
                ]),
                deviceTemplates: v.intersect([
                  DeviceTemplateMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object defining the template for a placement.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
            ),
          ),
        ),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      v.object({
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribePlacementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      v.object({
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        attributes: v.optional(
          v.pipe(
            v.record(v.string(), AttributeValueSchema),
            v.description(
              'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
            ),
          ),
        ),
      }),
    )
    .output(UpdatePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectNamePlacementsPlacementName: t.procedure
    .input(
      v.object({
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeletePlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('An optional user-defined description for the project.'),
          ),
        ),
        placementTemplate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAttributes: v.intersect([
                  DefaultPlacementAttributeMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                    ),
                  ),
                ]),
                deviceTemplates: v.intersect([
                  DeviceTemplateMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object defining the template for a placement.'),
          ),
        ),
      }),
    )
    .output(UpdateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectName: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectNamePlacementsPlacementNameDevices: t.procedure
    .input(
      v.object({
        projectName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        placementName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetDevicesInPlacementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
