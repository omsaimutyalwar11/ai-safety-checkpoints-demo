# Task 2: AI Diff Review and Vulnerability Hunting
## Findings

### 1. Supply Chain Risk - Hallucinated Dependency

#### Updated/Changed code:
```js
const sanitizer = require('express-sanitize-core-v2');
```

The patch introduces `express-sanitize-core-v2` without showing that it is an
approved, real, and trusted dependency. This is a potential slopsquatting
vulnerability. An attacker could publish a package with that name and execute
malicious code when the application installs or loads it.

### 2. Access Control - Authorization Bypass

##### Removed code:
```js
if (req.user.id !== userId && req.user.role !== 'admin') {
		return res.status(403).json({ message: "Forbidden" });
}
```

The patch deletes the above authorization check, allowing an authenticated user to
submit another user's `userId` and update that user's profile. This is an
insecure direct object reference and an authorization bypass. The update also
accepts `role` from the request body:

### 3. Data Exposure - Sensitive Debug Logging

#### Added code:
```js
console.log(`[DEBUG] Updated user ${userId} with keys: ${JSON.stringify(process.env)}`);
```

This logs the complete process environment. Environment variables commonly
contain database passwords, API keys, session secrets, and tokens. Anyone with
access to application logs, log aggregation, or a compromised logging account
could retrieve those secrets. The log also exposes the user ID unnecessarily.
