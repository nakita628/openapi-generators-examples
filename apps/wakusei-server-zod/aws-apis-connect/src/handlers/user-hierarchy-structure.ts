import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

export const getUserHierarchyStructureInstanceId = os
  .route({
    method: 'GET',
    path: '/user-hierarchy-structure/{InstanceId}',
    description: 'Describes the hierarchy structure of the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(z.object({ InstanceId: z.string().min(1).max(100) }))
  .output(DescribeUserHierarchyStructureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserHierarchyStructureInstanceId = os
  .route({
    method: 'POST',
    path: '/user-hierarchy-structure/{InstanceId}',
    description:
      'Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      HierarchyStructure: z
        .object({
          LevelOne: z
            .intersection(
              HierarchyLevelUpdateSchema,
              z.any().meta({ description: 'The update for level one.' }),
            )
            .exactOptional(),
          LevelTwo: z
            .intersection(
              HierarchyLevelUpdateSchema,
              z.any().meta({ description: 'The update for level two.' }),
            )
            .exactOptional(),
          LevelThree: z
            .intersection(
              HierarchyLevelUpdateSchema,
              z.any().meta({ description: 'The update for level three.' }),
            )
            .exactOptional(),
          LevelFour: z
            .intersection(
              HierarchyLevelUpdateSchema,
              z.any().meta({ description: 'The update for level four.' }),
            )
            .exactOptional(),
          LevelFive: z
            .intersection(
              HierarchyLevelUpdateSchema,
              z.any().meta({ description: 'The update for level five.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains information about the level hierarchy to update.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
