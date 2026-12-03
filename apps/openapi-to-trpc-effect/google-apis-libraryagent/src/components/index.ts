import { Schema } from 'effect'

export const GoogleExampleLibraryagentV1BookSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the book author.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
    }),
  ),
  read: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Value indicating whether the book has been read.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the book.' })),
}).annotate({ description: 'A single book in the library.' })

export type GoogleExampleLibraryagentV1BookSchema = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1BookSchema
>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = Schema.Struct({
  books: Schema.optionalKey(
    Schema.Array(GoogleExampleLibraryagentV1BookSchema).annotate({
      description: 'The list of books.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for LibraryAgent.ListBooks.' })

export type GoogleExampleLibraryagentV1ListBooksResponseSchema = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
    }),
  ),
  theme: Schema.optionalKey(Schema.String.annotate({ description: 'The theme of the shelf' })),
}).annotate({ description: 'A Shelf contains a collection of books with a theme.' })

export type GoogleExampleLibraryagentV1ShelfSchema = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
    }),
  ),
  shelves: Schema.optionalKey(
    Schema.Array(GoogleExampleLibraryagentV1ShelfSchema).annotate({
      description: 'The list of shelves.',
    }),
  ),
}).annotate({ description: 'Response message for LibraryAgent.ListShelves.' })

export type GoogleExampleLibraryagentV1ListShelvesResponseSchema = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>
