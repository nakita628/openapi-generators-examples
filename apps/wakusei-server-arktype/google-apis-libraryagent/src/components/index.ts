import { type } from 'arktype'

export const GoogleExampleLibraryagentV1BookSchema = type({
  'author?': type('string').describe('The name of the book author.'),
  'name?': type('string').describe(
    'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
  ),
  'read?': type('boolean').describe('Value indicating whether the book has been read.'),
  'title?': type('string').describe('The title of the book.'),
}).describe('A single book in the library.')

export type GoogleExampleLibraryagentV1BookSchema =
  typeof GoogleExampleLibraryagentV1BookSchema.infer

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = type({
  'books?': type(GoogleExampleLibraryagentV1BookSchema).array().describe('The list of books.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
  ),
}).describe('Response message for LibraryAgent.ListBooks.')

export type GoogleExampleLibraryagentV1ListBooksResponseSchema =
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema.infer

export const GoogleExampleLibraryagentV1ShelfSchema = type({
  'name?': type('string').describe(
    'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
  ),
  'theme?': type('string').describe('The theme of the shelf'),
}).describe('A Shelf contains a collection of books with a theme.')

export type GoogleExampleLibraryagentV1ShelfSchema =
  typeof GoogleExampleLibraryagentV1ShelfSchema.infer

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
  ),
  'shelves?': type(GoogleExampleLibraryagentV1ShelfSchema).array().describe('The list of shelves.'),
}).describe('Response message for LibraryAgent.ListShelves.')

export type GoogleExampleLibraryagentV1ListShelvesResponseSchema =
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema.infer
