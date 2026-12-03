import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateRoomRequestSchema,
  PaginationMetaSchema,
  RoomSchema,
  RoomSessionSchema,
} from '../components'

export const getRooms = os
  .route({
    method: 'GET',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'View a list of rooms.',
    successDescription: 'List rooms response.',
  })
  .input(
    z.object({
      'filter[date_created_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[unique_name]': z
        .string()
        .meta({ examples: ['my_video_room'] })
        .exactOptional(),
      include_sessions: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RoomSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRooms = os
  .route({
    method: 'POST',
    path: '/rooms',
    tags: ['Rooms'],
    summary: 'Create a room.',
    description: 'Synchronously create a Room.',
    successStatus: 201,
    successDescription: 'Create room response.',
  })
  .input(CreateRoomRequestSchema)
  .output(z.object({ data: RoomSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomId = os
  .route({
    method: 'GET',
    path: '/rooms/{room_id}',
    tags: ['Rooms'],
    summary: 'View a room.',
    successDescription: 'Get room response.',
  })
  .input(
    z.object({
      room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      include_sessions: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RoomSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoomsRoomId = os
  .route({
    method: 'DELETE',
    path: '/rooms/{room_id}',
    tags: ['Rooms'],
    summary: 'Delete a room.',
    description:
      "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(
    z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoomsRoomIdActionsGenerateJoinClientToken = os
  .route({
    method: 'POST',
    path: '/rooms/{room_id}/actions/generate_join_client_token',
    tags: ['Rooms Client Tokens'],
    summary: 'Create Client Token to join a room.',
    description:
      'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
    successStatus: 201,
    successDescription: 'Create room client token response.',
  })
  .input(
    z.object({
      room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      refresh_token_ttl_secs: z
        .int()
        .min(60)
        .max(86400)
        .default(3600)
        .meta({
          description:
            "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
          examples: [3600],
        })
        .exactOptional(),
      token_ttl_secs: z
        .int()
        .min(10)
        .max(3600)
        .default(600)
        .meta({
          description:
            "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
          examples: [600],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          refresh_token: z
            .jwt()
            .meta({
              examples: [
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
              ],
            })
            .exactOptional(),
          refresh_token_expires_at: z
            .string()
            .meta({
              description: 'ISO 8601 timestamp when the refresh token expires.',
              examples: ['2021-03-26T17:51:59Z'],
            })
            .exactOptional(),
          token: z
            .jwt()
            .meta({
              examples: [
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
              ],
            })
            .exactOptional(),
          token_expires_at: z
            .string()
            .meta({
              description: 'ISO 8601 timestamp when the token expires.',
              examples: ['2021-03-26T17:51:59Z'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              refresh_token:
                'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDkzNzA1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6ImQ3OWJlMzhjLWFkNTQtNGQ5ZC1hODc4LWExNjVjNTk0MGQwNyIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6InJlZnJlc2gifQ.FHsp7KlVXn1E5tTUiKZzmQ4of39gi57AakeQeqI0oAa8hzjFMVb0RGj-mxWTvHVen4GpgsUW_epqqaxK16viCA',
              refresh_token_expires_at: '2021-04-22T12:15:05Z',
              token:
                'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
              token_expires_at: '2021-04-22T12:24:55Z',
            },
          ],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoomsRoomIdActionsRefreshClientToken = os
  .route({
    method: 'POST',
    path: '/rooms/{room_id}/actions/refresh_client_token',
    tags: ['Rooms Client Tokens'],
    summary: 'Refresh Client Token to join a room.',
    description:
      'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
    successStatus: 201,
    successDescription: 'Refresh room client token response.',
  })
  .input(
    z.object({
      room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      refresh_token: z
        .jwt()
        .meta({
          examples: [
            'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
          ],
        }),
      token_ttl_secs: z
        .int()
        .min(10)
        .max(3600)
        .default(600)
        .meta({
          description:
            "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
          examples: [600],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          token: z
            .jwt()
            .meta({
              examples: [
                'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
              ],
            })
            .exactOptional(),
          token_expires_at: z
            .string()
            .meta({
              description: 'ISO 8601 timestamp when the token expires.',
              examples: ['2021-03-26T17:51:59Z'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              token:
                'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
              token_expires_at: '2021-04-22T12:24:55Z',
            },
          ],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomsRoomIdSessions = os
  .route({
    method: 'GET',
    path: '/rooms/{room_id}/sessions',
    tags: ['Rooms'],
    summary: 'View a list of room sessions.',
    successDescription: 'List room sessions response.',
  })
  .input(
    z.object({
      room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      'filter[date_created_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[active]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      include_participants: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RoomSessionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
