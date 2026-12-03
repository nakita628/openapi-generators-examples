import { os } from '@orpc/server'
import { type } from 'arktype'

export const postIpfsAdd = os
  .route({
    method: 'POST',
    path: '/ipfs/add',
    tags: ['IPFS » Add'],
    summary: 'Add a file to IPFS',
    description:
      'You need to `/ipfs/pin/add` an object to avoid it being garbage collected. This usage\nis being counted in your user account quota.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Returns information about added IPFS object',
  })
  .output(
    type({
      name: type('string').describe('Name of the file'),
      ipfs_hash: type('string').describe('IPFS hash of the file'),
      size: type('string').describe('IPFS node size in Bytes'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpfsGatewayIPFSPath = os
  .route({
    method: 'GET',
    path: '/ipfs/gateway/{IPFS_path}',
    tags: ['IPFS » Gateway'],
    summary: 'Relay to an IPFS gateway',
    description:
      'Retrieve an object from the IPFS gateway (useful if you do not want to rely on a public gateway, such as `ipfs.blockfrost.dev`).\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Returns the object content',
  })
  .input(type({ IPFS_path: type('string').describe('Path to the IPFS object') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpfsPinAddIPFSPath = os
  .route({
    method: 'POST',
    path: '/ipfs/pin/add/{IPFS_path}',
    tags: ['IPFS » Pins'],
    summary: 'Pin an object',
    description:
      "Pinning is necessary to avoid regular garbage collection (deletion) of IPFS objects. Non-pinned objects are regularly being removed without prior notice. Pinned objects are counted in your user storage quota.\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin's immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n",
    successDescription: 'Returns pinned object',
  })
  .input(
    type({
      IPFS_path: type('string').describe('Path to the IPFS object'),
      'filecoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
      state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
        'State of the pin action',
      ),
      filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpfsPinList = os
  .route({
    method: 'GET',
    path: '/ipfs/pin/list',
    tags: ['IPFS » Pins'],
    summary: 'List pinned objects',
    description:
      'List objects pinned to local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Returns pinned objects',
  })
  .input(
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type(
      type({
        time_created: type('number.integer').describe(
          'Creation time of the IPFS object on our backends',
        ),
        time_pinned: type('number.integer').describe('Pin time of the IPFS object on our backends'),
        ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
        size: type('string').describe('Size of the object in Bytes'),
        state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
          'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
        ),
        filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpfsPinListIPFSPath = os
  .route({
    method: 'GET',
    path: '/ipfs/pin/list/{IPFS_path}',
    tags: ['IPFS » Pins'],
    summary: 'Get details about pinned object',
    description:
      'Get information about locally pinned IPFS object\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Returns the pins pinned',
  })
  .input(type({ IPFS_path: type('string').describe('The path to the IPFS object') }))
  .output(
    type({
      time_created: type('number.integer').describe(
        'Time of the creation of the IPFS object on our backends',
      ),
      time_pinned: type('number.integer').describe(
        'Time of the pin of the IPFS object on our backends',
      ),
      ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
      size: type('string').describe('Size of the object in Bytes'),
      state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
        'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
      ),
      filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpfsPinRemoveIPFSPath = os
  .route({
    method: 'POST',
    path: '/ipfs/pin/remove/{IPFS_path}',
    tags: ['IPFS » Pins'],
    summary: 'Remove a IPFS pin',
    description:
      'Remove pinned objects from local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin\'s immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n',
    successDescription: 'Returns the pins removed',
  })
  .input(type({ IPFS_path: type('string').describe('The path to the IPFS object') }))
  .output(
    type({
      ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
      state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
        'State of the pin action',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
