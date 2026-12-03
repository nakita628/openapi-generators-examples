import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        padID: v.optional(v.string()),
        text: v.optional(v.string()),
        authorID: v.optional(v.string()),
        time: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        padID: v.optional(v.string()),
        text: v.optional(v.string()),
        authorID: v.optional(v.string()),
        time: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getAppendText: oc
    .route({ method: 'GET', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postAppendText: oc
    .route({ method: 'POST', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCopyPad: oc
    .route({ method: 'GET', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCopyPad: oc
    .route({ method: 'POST', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCopyPadWithoutHistory: oc
    .route({ method: 'GET', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCopyPadWithoutHistory: oc
    .route({ method: 'POST', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCreateAuthor: oc
    .route({
      method: 'GET',
      path: '/createAuthor',
      tags: ['author'],
      summary: 'creates a new author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCreateAuthor: oc
    .route({
      method: 'POST',
      path: '/createAuthor',
      tags: ['author'],
      summary: 'creates a new author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCreateAuthorIfNotExistsFor: oc
    .route({
      method: 'GET',
      path: '/createAuthorIfNotExistsFor',
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorMapper: v.optional(v.string()), name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCreateAuthorIfNotExistsFor: oc
    .route({
      method: 'POST',
      path: '/createAuthorIfNotExistsFor',
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorMapper: v.optional(v.string()), name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCreateDiffHTML: oc
    .route({
      method: 'GET',
      path: '/createDiffHTML',
      tags: ['pad'],
      successDescription: 'ok (code 0)',
    })
    .input(
      v.object({
        padID: v.optional(v.string()),
        startRev: v.optional(v.string()),
        endRev: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({})),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCreateDiffHTML: oc
    .route({
      method: 'POST',
      path: '/createDiffHTML',
      tags: ['pad'],
      successDescription: 'ok (code 0)',
    })
    .input(
      v.object({
        padID: v.optional(v.string()),
        startRev: v.optional(v.string()),
        endRev: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({})),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getCreateGroupIfNotExistsFor: oc
    .route({
      method: 'GET',
      path: '/createGroupIfNotExistsFor',
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupMapper: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postCreateGroupIfNotExistsFor: oc
    .route({
      method: 'POST',
      path: '/createGroupIfNotExistsFor',
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupMapper: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        groupID: v.optional(v.string()),
        padName: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        groupID: v.optional(v.string()),
        padName: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        groupID: v.optional(v.string()),
        authorID: v.optional(v.string()),
        validUntil: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ sessionID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        groupID: v.optional(v.string()),
        authorID: v.optional(v.string()),
        validUntil: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ sessionID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getDeleteGroup: oc
    .route({
      method: 'GET',
      path: '/deleteGroup',
      tags: ['group'],
      summary: 'deletes a group',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/deleteGroup',
      tags: ['group'],
      summary: 'deletes a group',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getDeletePad: oc
    .route({
      method: 'GET',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postDeletePad: oc
    .route({
      method: 'POST',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getDeleteSession: oc
    .route({
      method: 'GET',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ sessionID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postDeleteSession: oc
    .route({
      method: 'POST',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ sessionID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetAttributePool: oc
    .route({ method: 'GET', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetAttributePool: oc
    .route({ method: 'POST', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetAuthorName: oc
    .route({
      method: 'GET',
      path: '/getAuthorName',
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetAuthorName: oc
    .route({
      method: 'POST',
      path: '/getAuthorName',
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetChatHead: oc
    .route({
      method: 'GET',
      path: '/getChatHead',
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              chatHead: v.partial(
                v.object({
                  text: v.string(),
                  time: v.pipe(v.number(), v.integer()),
                  userId: v.string(),
                  userName: v.string(),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetChatHead: oc
    .route({
      method: 'POST',
      path: '/getChatHead',
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              chatHead: v.partial(
                v.object({
                  text: v.string(),
                  time: v.pipe(v.number(), v.integer()),
                  userId: v.string(),
                  userName: v.string(),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        padID: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              messages: v.array(
                v.partial(
                  v.object({
                    text: v.string(),
                    time: v.pipe(v.number(), v.integer()),
                    userId: v.string(),
                    userName: v.string(),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.object({
        padID: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              messages: v.array(
                v.partial(
                  v.object({
                    text: v.string(),
                    time: v.pipe(v.number(), v.integer()),
                    userId: v.string(),
                    userName: v.string(),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetHTML: oc
    .route({
      method: 'GET',
      path: '/getHTML',
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ html: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetHTML: oc
    .route({
      method: 'POST',
      path: '/getHTML',
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ html: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetLastEdited: oc
    .route({
      method: 'GET',
      path: '/getLastEdited',
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetLastEdited: oc
    .route({
      method: 'POST',
      path: '/getLastEdited',
      tags: ['pad'],
      summary: 'returns the timestamp of the last revision of the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetPadID: oc
    .route({ method: 'GET', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(v.object({ roID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetPadID: oc
    .route({ method: 'POST', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(v.object({ roID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/getPublicStatus',
      tags: ['pad'],
      summary: 'return true of false',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ publicStatus: v.boolean() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetPublicStatus: oc
    .route({
      method: 'POST',
      path: '/getPublicStatus',
      tags: ['pad'],
      summary: 'return true of false',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ publicStatus: v.boolean() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetReadOnlyID: oc
    .route({
      method: 'GET',
      path: '/getReadOnlyID',
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ readOnlyID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetReadOnlyID: oc
    .route({
      method: 'POST',
      path: '/getReadOnlyID',
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ readOnlyID: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetRevisionChangeset: oc
    .route({ method: 'GET', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetRevisionChangeset: oc
    .route({ method: 'POST', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetRevisionsCount: oc
    .route({
      method: 'GET',
      path: '/getRevisionsCount',
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetRevisionsCount: oc
    .route({
      method: 'POST',
      path: '/getRevisionsCount',
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetSavedRevisionsCount: oc
    .route({ method: 'GET', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetSavedRevisionsCount: oc
    .route({ method: 'POST', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetSessionInfo: oc
    .route({
      method: 'GET',
      path: '/getSessionInfo',
      tags: ['session'],
      summary: 'returns informations about a session',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ sessionID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetSessionInfo: oc
    .route({
      method: 'POST',
      path: '/getSessionInfo',
      tags: ['session'],
      summary: 'returns informations about a session',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ sessionID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetStats: oc
    .route({ method: 'GET', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetStats: oc
    .route({ method: 'POST', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getGetText: oc
    .route({
      method: 'GET',
      path: '/getText',
      tags: ['pad'],
      summary: 'returns the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ text: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postGetText: oc
    .route({
      method: 'POST',
      path: '/getText',
      tags: ['pad'],
      summary: 'returns the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ text: v.string() })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListAllGroups: oc
    .route({
      method: 'GET',
      path: '/listAllGroups',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListAllGroups: oc
    .route({
      method: 'POST',
      path: '/listAllGroups',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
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
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListAuthorsOfPad: oc
    .route({
      method: 'GET',
      path: '/listAuthorsOfPad',
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListAuthorsOfPad: oc
    .route({
      method: 'POST',
      path: '/listAuthorsOfPad',
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListPads: oc
    .route({
      method: 'GET',
      path: '/listPads',
      tags: ['group'],
      summary: 'returns all pads of this group',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListPads: oc
    .route({
      method: 'POST',
      path: '/listPads',
      tags: ['group'],
      summary: 'returns all pads of this group',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListPadsOfAuthor: oc
    .route({
      method: 'GET',
      path: '/listPadsOfAuthor',
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListPadsOfAuthor: oc
    .route({
      method: 'POST',
      path: '/listPadsOfAuthor',
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListSavedRevisions: oc
    .route({ method: 'GET', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListSavedRevisions: oc
    .route({ method: 'POST', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListSessionsOfAuthor: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfAuthor',
      tags: ['author'],
      summary: 'returns all sessions of an author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListSessionsOfAuthor: oc
    .route({
      method: 'POST',
      path: '/listSessionsOfAuthor',
      tags: ['author'],
      summary: 'returns all sessions of an author',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ authorID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getListSessionsOfGroup: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postListSessionsOfGroup: oc
    .route({
      method: 'POST',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ groupID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              sessions: v.array(
                v.partial(
                  v.object({
                    authorID: v.string(),
                    groupID: v.string(),
                    id: v.string(),
                    validUntil: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getMovePad: oc
    .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postMovePad: oc
    .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      v.object({
        sourceID: v.optional(v.string()),
        destinationID: v.optional(v.string()),
        force: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getPadUsers: oc
    .route({
      method: 'GET',
      path: '/padUsers',
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              padUsers: v.array(
                v.partial(
                  v.object({
                    colorId: v.string(),
                    id: v.string(),
                    name: v.string(),
                    timestamp: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postPadUsers: oc
    .route({
      method: 'POST',
      path: '/padUsers',
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(
            v.object({
              padUsers: v.array(
                v.partial(
                  v.object({
                    colorId: v.string(),
                    id: v.string(),
                    name: v.string(),
                    timestamp: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getPadUsersCount: oc
    .route({
      method: 'GET',
      path: '/padUsersCount',
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postPadUsersCount: oc
    .route({
      method: 'POST',
      path: '/padUsersCount',
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getRestoreRevision: oc
    .route({ method: 'GET', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postRestoreRevision: oc
    .route({ method: 'POST', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getSaveRevision: oc
    .route({ method: 'GET', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postSaveRevision: oc
    .route({ method: 'POST', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getSendClientsMessage: oc
    .route({
      method: 'GET',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), msg: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postSendClientsMessage: oc
    .route({
      method: 'POST',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), msg: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getSetHTML: oc
    .route({
      method: 'GET',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), html: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postSetHTML: oc
    .route({
      method: 'POST',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), html: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getSetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), publicStatus: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postSetPublicStatus: oc
    .route({
      method: 'POST',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), publicStatus: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  getSetText: oc
    .route({
      method: 'GET',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
  postSetText: oc
    .route({
      method: 'POST',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    ),
}
