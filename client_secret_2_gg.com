{
    "web": {
        "client_id":"793194903923-gknr1f5p72817onhklvfv0q0haduni8t.apps.googleusercontent.com",
        "project_id":"quy-project-476309",
        "auth_uri":"https://accounts.google.com/o/oauth2/auth",
        "token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_secret":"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",
        "redirect_uris":["http://localhost:3066/api/auth/google/callback","http://localhost:3069/api/auth/google/callback"],
        "javascript_origins":["http://localhost:3000","http://localhost:3066","http://localhost:3069"]
        }
}