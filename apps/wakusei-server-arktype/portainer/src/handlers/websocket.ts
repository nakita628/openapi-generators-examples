import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWebsocketAttach = os
  .route({
    method: 'GET',
    path: '/websocket/attach',
    tags: ['websocket'],
    summary: 'Attach a websocket',
    description:
      'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan AttachStart operation HTTP request will be created and hijacked.\n**Access policy**: authenticated',
  })
  .input(
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nodeName?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketExec = os
  .route({
    method: 'GET',
    path: '/websocket/exec',
    tags: ['websocket'],
    summary: 'Execute a websocket',
    description:
      'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan ExecStart operation HTTP request will be created and hijacked.',
  })
  .input(
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nodeName?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketKubernetesShell = os
  .route({
    method: 'GET',
    path: '/websocket/kubernetes-shell',
    tags: ['websocket'],
    summary: 'Execute a websocket on kubectl shell pod',
    description:
      'The request will be upgraded to the websocket protocol. The request will proxy input from the client to the pod via long-lived websocket connection.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketPod = os
  .route({
    method: 'GET',
    path: '/websocket/pod',
    tags: ['websocket'],
    summary: 'Execute a websocket on pod',
    description:
      'The request will be upgraded to the websocket protocol.\n**Access policy**: authenticated',
  })
  .input(
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: type('string'),
      podName: type('string'),
      containerName: type('string'),
      command: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
