import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchThingsResponseSchema, UrnSchema, VersionSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchThings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    description:
      "<p>Searches for things associated with the specified entity. You can search by both device and device model.</p> <p>For example, if two different devices, camera1 and camera2, implement the camera device model, the user can associate thing1 to camera1 and thing2 to camera2. <code>SearchThings(camera2)</code> will return only thing2, but <code>SearchThings(camera)</code> will return both thing1 and thing2.</p> <p>This action searches for exact matches and doesn't perform partial text matching.</p>",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      entityId: v.intersect([
        UrnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
          ),
        ),
      ]),
      namespaceVersion: v.optional(
        v.intersect([
          VersionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchThingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
