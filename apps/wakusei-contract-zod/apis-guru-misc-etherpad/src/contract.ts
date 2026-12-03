import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAppendChatMessage: oc
    .route({
      method: 'GET',
      path: '/appendChatMessage',
      tags: ['pad'],
      summary: 'appends a chat message',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        text: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        time: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postAppendChatMessage: oc
    .route({
      method: 'POST',
      path: '/appendChatMessage',
      tags: ['pad'],
      summary: 'appends a chat message',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        text: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        time: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getAppendText: oc
    .route({ method: 'GET', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postAppendText: oc
    .route({ method: 'POST', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCheckToken: oc
    .route({
      method: 'GET',
      path: '/checkToken',
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCheckToken: oc
    .route({
      method: 'POST',
      path: '/checkToken',
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCopyPad: oc
    .route({ method: 'GET', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCopyPad: oc
    .route({ method: 'POST', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCopyPadWithoutHistory: oc
    .route({ method: 'GET', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCopyPadWithoutHistory: oc
    .route({ method: 'POST', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateAuthor: oc
    .route({
      method: 'GET',
      path: '/createAuthor',
      tags: ['author'],
      summary: 'creates a new author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ name: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateAuthor: oc
    .route({
      method: 'POST',
      path: '/createAuthor',
      tags: ['author'],
      summary: 'creates a new author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ name: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateAuthorIfNotExistsFor: oc
    .route({
      method: 'GET',
      path: '/createAuthorIfNotExistsFor',
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateAuthorIfNotExistsFor: oc
    .route({
      method: 'POST',
      path: '/createAuthorIfNotExistsFor',
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateDiffHTML: oc
    .route({
      method: 'GET',
      path: '/createDiffHTML',
      tags: ['pad'],
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({}).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateDiffHTML: oc
    .route({
      method: 'POST',
      path: '/createDiffHTML',
      tags: ['pad'],
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({}).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateGroup: oc
    .route({
      method: 'GET',
      path: '/createGroup',
      tags: ['group'],
      summary: 'creates a new group',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateGroup: oc
    .route({
      method: 'POST',
      path: '/createGroup',
      tags: ['group'],
      summary: 'creates a new group',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateGroupIfNotExistsFor: oc
    .route({
      method: 'GET',
      path: '/createGroupIfNotExistsFor',
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupMapper: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateGroupIfNotExistsFor: oc
    .route({
      method: 'POST',
      path: '/createGroupIfNotExistsFor',
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupMapper: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateGroupPad: oc
    .route({
      method: 'GET',
      path: '/createGroupPad',
      tags: ['group'],
      summary: 'creates a new pad in this group',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        padName: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateGroupPad: oc
    .route({
      method: 'POST',
      path: '/createGroupPad',
      tags: ['group'],
      summary: 'creates a new pad in this group',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        padName: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreatePad: oc
    .route({
      method: 'GET',
      path: '/createPad',
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreatePad: oc
    .route({
      method: 'POST',
      path: '/createPad',
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getCreateSession: oc
    .route({
      method: 'GET',
      path: '/createSession',
      tags: ['session'],
      summary: 'creates a new session. validUntil is an unix timestamp in seconds',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postCreateSession: oc
    .route({
      method: 'POST',
      path: '/createSession',
      tags: ['session'],
      summary: 'creates a new session. validUntil is an unix timestamp in seconds',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getDeleteGroup: oc
    .route({
      method: 'GET',
      path: '/deleteGroup',
      tags: ['group'],
      summary: 'deletes a group',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/deleteGroup',
      tags: ['group'],
      summary: 'deletes a group',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getDeletePad: oc
    .route({
      method: 'GET',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postDeletePad: oc
    .route({
      method: 'POST',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getDeleteSession: oc
    .route({
      method: 'GET',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ sessionID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postDeleteSession: oc
    .route({
      method: 'POST',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ sessionID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetAttributePool: oc
    .route({ method: 'GET', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetAttributePool: oc
    .route({ method: 'POST', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetAuthorName: oc
    .route({
      method: 'GET',
      path: '/getAuthorName',
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetAuthorName: oc
    .route({
      method: 'POST',
      path: '/getAuthorName',
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetChatHead: oc
    .route({
      method: 'GET',
      path: '/getChatHead',
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            chatHead: z
              .object({
                text: z.string().exactOptional(),
                time: z.int().exactOptional(),
                userId: z.string().exactOptional(),
                userName: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetChatHead: oc
    .route({
      method: 'POST',
      path: '/getChatHead',
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            chatHead: z
              .object({
                text: z.string().exactOptional(),
                time: z.int().exactOptional(),
                userId: z.string().exactOptional(),
                userName: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetChatHistory: oc
    .route({
      method: 'GET',
      path: '/getChatHistory',
      tags: ['pad'],
      summary: 'returns the chat history',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            messages: z
              .array(
                z.object({
                  text: z.string().exactOptional(),
                  time: z.int().exactOptional(),
                  userId: z.string().exactOptional(),
                  userName: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetChatHistory: oc
    .route({
      method: 'POST',
      path: '/getChatHistory',
      tags: ['pad'],
      summary: 'returns the chat history',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            messages: z
              .array(
                z.object({
                  text: z.string().exactOptional(),
                  time: z.int().exactOptional(),
                  userId: z.string().exactOptional(),
                  userName: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetHTML: oc
    .route({
      method: 'GET',
      path: '/getHTML',
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ html: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetHTML: oc
    .route({
      method: 'POST',
      path: '/getHTML',
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ html: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetLastEdited: oc
    .route({
      method: 'GET',
      path: '/getLastEdited',
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetLastEdited: oc
    .route({
      method: 'POST',
      path: '/getLastEdited',
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetPadID: oc
    .route({ method: 'GET', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(z.object({ roID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetPadID: oc
    .route({ method: 'POST', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(z.object({ roID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/getPublicStatus',
      tags: ['pad'],
      summary: 'return true of false',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetPublicStatus: oc
    .route({
      method: 'POST',
      path: '/getPublicStatus',
      tags: ['pad'],
      summary: 'return true of false',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetReadOnlyID: oc
    .route({
      method: 'GET',
      path: '/getReadOnlyID',
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetReadOnlyID: oc
    .route({
      method: 'POST',
      path: '/getReadOnlyID',
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetRevisionChangeset: oc
    .route({ method: 'GET', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetRevisionChangeset: oc
    .route({ method: 'POST', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetRevisionsCount: oc
    .route({
      method: 'GET',
      path: '/getRevisionsCount',
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetRevisionsCount: oc
    .route({
      method: 'POST',
      path: '/getRevisionsCount',
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetSavedRevisionsCount: oc
    .route({ method: 'GET', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetSavedRevisionsCount: oc
    .route({ method: 'POST', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetSessionInfo: oc
    .route({
      method: 'GET',
      path: '/getSessionInfo',
      tags: ['session'],
      summary: 'returns informations about a session',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ sessionID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetSessionInfo: oc
    .route({
      method: 'POST',
      path: '/getSessionInfo',
      tags: ['session'],
      summary: 'returns informations about a session',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ sessionID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetStats: oc
    .route({ method: 'GET', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetStats: oc
    .route({ method: 'POST', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getGetText: oc
    .route({
      method: 'GET',
      path: '/getText',
      tags: ['pad'],
      summary: 'returns the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ text: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postGetText: oc
    .route({
      method: 'POST',
      path: '/getText',
      tags: ['pad'],
      summary: 'returns the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ text: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListAllGroups: oc
    .route({
      method: 'GET',
      path: '/listAllGroups',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListAllGroups: oc
    .route({
      method: 'POST',
      path: '/listAllGroups',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListAllPads: oc
    .route({
      method: 'GET',
      path: '/listAllPads',
      tags: ['pad'],
      summary: 'list all the pads',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListAllPads: oc
    .route({
      method: 'POST',
      path: '/listAllPads',
      tags: ['pad'],
      summary: 'list all the pads',
      successDescription: 'ok (code 0)',
    })
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListAuthorsOfPad: oc
    .route({
      method: 'GET',
      path: '/listAuthorsOfPad',
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListAuthorsOfPad: oc
    .route({
      method: 'POST',
      path: '/listAuthorsOfPad',
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListPads: oc
    .route({
      method: 'GET',
      path: '/listPads',
      tags: ['group'],
      summary: 'returns all pads of this group',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListPads: oc
    .route({
      method: 'POST',
      path: '/listPads',
      tags: ['group'],
      summary: 'returns all pads of this group',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListPadsOfAuthor: oc
    .route({
      method: 'GET',
      path: '/listPadsOfAuthor',
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListPadsOfAuthor: oc
    .route({
      method: 'POST',
      path: '/listPadsOfAuthor',
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListSavedRevisions: oc
    .route({ method: 'GET', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListSavedRevisions: oc
    .route({ method: 'POST', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListSessionsOfAuthor: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfAuthor',
      tags: ['author'],
      summary: 'returns all sessions of an author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListSessionsOfAuthor: oc
    .route({
      method: 'POST',
      path: '/listSessionsOfAuthor',
      tags: ['author'],
      summary: 'returns all sessions of an author',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getListSessionsOfGroup: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postListSessionsOfGroup: oc
    .route({
      method: 'POST',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getMovePad: oc
    .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postMovePad: oc
    .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getPadUsers: oc
    .route({
      method: 'GET',
      path: '/padUsers',
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            padUsers: z
              .array(
                z.object({
                  colorId: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  timestamp: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postPadUsers: oc
    .route({
      method: 'POST',
      path: '/padUsers',
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            padUsers: z
              .array(
                z.object({
                  colorId: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  timestamp: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getPadUsersCount: oc
    .route({
      method: 'GET',
      path: '/padUsersCount',
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postPadUsersCount: oc
    .route({
      method: 'POST',
      path: '/padUsersCount',
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getRestoreRevision: oc
    .route({ method: 'GET', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postRestoreRevision: oc
    .route({ method: 'POST', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getSaveRevision: oc
    .route({ method: 'GET', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postSaveRevision: oc
    .route({ method: 'POST', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getSendClientsMessage: oc
    .route({
      method: 'GET',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postSendClientsMessage: oc
    .route({
      method: 'POST',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getSetHTML: oc
    .route({
      method: 'GET',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postSetHTML: oc
    .route({
      method: 'POST',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getSetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postSetPublicStatus: oc
    .route({
      method: 'POST',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(
      z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getSetText: oc
    .route({
      method: 'GET',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  postSetText: oc
    .route({
      method: 'POST',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
}
