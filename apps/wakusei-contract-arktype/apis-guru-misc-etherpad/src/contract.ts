import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'padID?': type('string'),
        'text?': type('string'),
        'authorID?': type('string'),
        'time?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postAppendChatMessage: oc
    .route({
      method: 'POST',
      path: '/appendChatMessage',
      tags: ['pad'],
      summary: 'appends a chat message',
      successDescription: 'ok (code 0)',
    })
    .input(
      type({
        'padID?': type('string'),
        'text?': type('string'),
        'authorID?': type('string'),
        'time?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getAppendText: oc
    .route({ method: 'GET', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postAppendText: oc
    .route({ method: 'POST', path: '/appendText', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCheckToken: oc
    .route({
      method: 'GET',
      path: '/checkToken',
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      successDescription: 'ok (code 0)',
    })
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCheckToken: oc
    .route({
      method: 'POST',
      path: '/checkToken',
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      successDescription: 'ok (code 0)',
    })
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCopyPad: oc
    .route({ method: 'GET', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCopyPad: oc
    .route({ method: 'POST', path: '/copyPad', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCopyPadWithoutHistory: oc
    .route({ method: 'GET', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCopyPadWithoutHistory: oc
    .route({ method: 'POST', path: '/copyPadWithoutHistory', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCreateAuthor: oc
    .route({
      method: 'GET',
      path: '/createAuthor',
      tags: ['author'],
      summary: 'creates a new author',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'name?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'name?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'authorMapper?': type('string'), 'name?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'authorMapper?': type('string'), 'name?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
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
      type({ 'padID?': type('string'), 'startRev?': type('string'), 'endRev?': type('string') }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCreateDiffHTML: oc
    .route({
      method: 'POST',
      path: '/createDiffHTML',
      tags: ['pad'],
      successDescription: 'ok (code 0)',
    })
    .input(
      type({ 'padID?': type('string'), 'startRev?': type('string'), 'endRev?': type('string') }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCreateGroup: oc
    .route({
      method: 'GET',
      path: '/createGroup',
      tags: ['group'],
      summary: 'creates a new group',
      successDescription: 'ok (code 0)',
    })
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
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
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'groupMapper?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'groupMapper?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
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
      type({ 'groupID?': type('string'), 'padName?': type('string'), 'text?': type('string') }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCreateGroupPad: oc
    .route({
      method: 'POST',
      path: '/createGroupPad',
      tags: ['group'],
      summary: 'creates a new pad in this group',
      successDescription: 'ok (code 0)',
    })
    .input(
      type({ 'groupID?': type('string'), 'padName?': type('string'), 'text?': type('string') }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCreatePad: oc
    .route({
      method: 'GET',
      path: '/createPad',
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postCreatePad: oc
    .route({
      method: 'POST',
      path: '/createPad',
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getCreateSession: oc
    .route({
      method: 'GET',
      path: '/createSession',
      tags: ['session'],
      summary: 'creates a new session. validUntil is an unix timestamp in seconds',
      successDescription: 'ok (code 0)',
    })
    .input(
      type({
        'groupID?': type('string'),
        'authorID?': type('string'),
        'validUntil?': type('string'),
      }),
    )
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'sessionID?': 'string' }),
        'message?': 'string',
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
      type({
        'groupID?': type('string'),
        'authorID?': type('string'),
        'validUntil?': type('string'),
      }),
    )
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'sessionID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'groupID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/deleteGroup',
      tags: ['group'],
      summary: 'deletes a group',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'groupID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getDeletePad: oc
    .route({
      method: 'GET',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postDeletePad: oc
    .route({
      method: 'POST',
      path: '/deletePad',
      tags: ['pad'],
      summary: 'deletes a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getDeleteSession: oc
    .route({
      method: 'GET',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'sessionID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postDeleteSession: oc
    .route({
      method: 'POST',
      path: '/deleteSession',
      tags: ['session'],
      summary: 'deletes a session',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'sessionID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetAttributePool: oc
    .route({ method: 'GET', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postGetAttributePool: oc
    .route({ method: 'POST', path: '/getAttributePool', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetAuthorName: oc
    .route({
      method: 'GET',
      path: '/getAuthorName',
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        }),
        'message?': 'string',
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
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'chatHead?': type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'chatHead?': type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string'), 'start?': type('string'), 'end?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'messages?': type(
            type({
              'text?': 'string',
              'time?': 'number.integer',
              'userId?': 'string',
              'userName?': 'string',
            }),
          ).array(),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string'), 'start?': type('string'), 'end?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'messages?': type(
            type({
              'text?': 'string',
              'time?': 'number.integer',
              'userId?': 'string',
              'userName?': 'string',
            }),
          ).array(),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'html?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'html?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'lastEdited?': 'number.integer' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'lastEdited?': 'number.integer' }),
        'message?': 'string',
      }),
    ),
  getGetPadID: oc
    .route({ method: 'GET', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(type({ 'roID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postGetPadID: oc
    .route({ method: 'POST', path: '/getPadID', successDescription: 'ok (code 0)' })
    .input(type({ 'roID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/getPublicStatus',
      tags: ['pad'],
      summary: 'return true of false',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'publicStatus?': 'boolean' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'publicStatus?': 'boolean' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'readOnlyID?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'readOnlyID?': 'string' }),
        'message?': 'string',
      }),
    ),
  getGetRevisionChangeset: oc
    .route({ method: 'GET', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postGetRevisionChangeset: oc
    .route({ method: 'POST', path: '/getRevisionChangeset', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetRevisionsCount: oc
    .route({
      method: 'GET',
      path: '/getRevisionsCount',
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'revisions?': 'number.integer' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'revisions?': 'number.integer' }),
        'message?': 'string',
      }),
    ),
  getGetSavedRevisionsCount: oc
    .route({ method: 'GET', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postGetSavedRevisionsCount: oc
    .route({ method: 'POST', path: '/getSavedRevisionsCount', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetSessionInfo: oc
    .route({
      method: 'GET',
      path: '/getSessionInfo',
      tags: ['session'],
      summary: 'returns informations about a session',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'sessionID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        }),
        'message?': 'string',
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
    .input(type({ 'sessionID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        }),
        'message?': 'string',
      }),
    ),
  getGetStats: oc
    .route({ method: 'GET', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postGetStats: oc
    .route({ method: 'POST', path: '/getStats', successDescription: 'ok (code 0)' })
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getGetText: oc
    .route({
      method: 'GET',
      path: '/getText',
      tags: ['pad'],
      summary: 'returns the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'text?': 'string' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'text?': 'string' }),
        'message?': 'string',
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
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupIDs?': 'string[]' }),
        'message?': 'string',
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
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupIDs?': 'string[]' }),
        'message?': 'string',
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
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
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
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'groupID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'groupID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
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
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
      }),
    ),
  getListSavedRevisions: oc
    .route({ method: 'GET', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postListSavedRevisions: oc
    .route({ method: 'POST', path: '/listSavedRevisions', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getListSessionsOfAuthor: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfAuthor',
      tags: ['author'],
      summary: 'returns all sessions of an author',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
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
    .input(type({ 'authorID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    ),
  getListSessionsOfGroup: oc
    .route({
      method: 'GET',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'groupID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    ),
  postListSessionsOfGroup: oc
    .route({
      method: 'POST',
      path: '/listSessionsOfGroup',
      tags: ['group'],
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'groupID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    ),
  getMovePad: oc
    .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postMovePad: oc
    .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
    .input(
      type({
        'sourceID?': type('string'),
        'destinationID?': type('string'),
        'force?': type('string'),
      }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getPadUsers: oc
    .route({
      method: 'GET',
      path: '/padUsers',
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'padUsers?': type(
            type({
              'colorId?': 'string',
              'id?': 'string',
              'name?': 'string',
              'timestamp?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'padUsers?': type(
            type({
              'colorId?': 'string',
              'id?': 'string',
              'name?': 'string',
              'timestamp?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padUsersCount?': 'number.integer' }),
        'message?': 'string',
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
    .input(type({ 'padID?': type('string') }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padUsersCount?': 'number.integer' }),
        'message?': 'string',
      }),
    ),
  getRestoreRevision: oc
    .route({ method: 'GET', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postRestoreRevision: oc
    .route({ method: 'POST', path: '/restoreRevision', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getSaveRevision: oc
    .route({ method: 'GET', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postSaveRevision: oc
    .route({ method: 'POST', path: '/saveRevision', successDescription: 'ok (code 0)' })
    .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getSendClientsMessage: oc
    .route({
      method: 'GET',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'msg?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postSendClientsMessage: oc
    .route({
      method: 'POST',
      path: '/sendClientsMessage',
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'msg?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getSetHTML: oc
    .route({
      method: 'GET',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'html?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postSetHTML: oc
    .route({
      method: 'POST',
      path: '/setHTML',
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'html?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getSetPublicStatus: oc
    .route({
      method: 'GET',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'publicStatus?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postSetPublicStatus: oc
    .route({
      method: 'POST',
      path: '/setPublicStatus',
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'publicStatus?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  getSetText: oc
    .route({
      method: 'GET',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
  postSetText: oc
    .route({
      method: 'POST',
      path: '/setText',
      tags: ['pad'],
      summary: 'sets the text of a pad',
      successDescription: 'ok (code 0)',
    })
    .input(type({ 'padID?': type('string'), 'text?': type('string') }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })),
}
