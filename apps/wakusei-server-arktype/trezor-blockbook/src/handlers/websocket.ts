import { os } from '@orpc/server'

export const getWebsocket = os
  .route({
    method: 'GET',
    path: '/websocket',
    tags: ['WebSocket'],
    summary: 'WebSocket upgrade endpoint.',
    description:
      'Connect with a WebSocket client and exchange JSON messages using the\nWsRequest/WsResponse schemas. The endpoint can also be explored through\n/test-websocket.html on a Blockbook instance.\n\nDuring a backend reorg, new-block notifications can contain a block\nhash at the same or even smaller height.\n\nLoad estimate: Variable; idle connections are low, request methods\ncost roughly like their REST equivalents, and subscriptions grow with\nconnection count, subscribed addresses, and event frequency.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
