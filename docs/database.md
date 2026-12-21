# Database Design

## Overview

By applying Supabase PostgreSQL as the database, using anonymous login as identity check, and store the character information.

## Characters Table

| Column | Type | Description |
|---|---|---|
| id | uuid | Unique id number for characters |
| created_at | timestamptz | Character created time |
| visitor_belongs | uuid | The visitor identity this character belongs to |
| country | text | Country information |
| interaction_amount | int4 | Cumulated interaction amount(To be used in future developing) |
| name | text | Character name |

## Messages Table

| Column | Type | Description |
|---|---|---|
| id | uuid | Unique id number for messages |
| created_at | timestamptz | Message created time |
| character_belongs | uuid | The artifical visitor identity this character belongs to |
| sender | text | Message sender |
| content | text | Message content |

## Foreign Key Relationships

1. characters.visitor_belongs → auth.users.id

Establish relationship between characters and anonymous user.

2. messages.character_belongs → characters.id

Establish relationship between message with characters or anonymous user.

## Row Level Security

| Table | Operation | Permission Declare |
|---|---|---|
| characters | SELECT | Read the characters related by |
| characters | INSERT | Write the characters related by |
| characters | UPDATE | Update the characters information related by |
| messages | SELECT | Read the messages related by |
| messages | INSERT | Read the messages related by |