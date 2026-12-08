
const SUPABASE_URL = "https://kclstclxuitwarvahzha.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_TzGvEjQvkJBP1qIf4WCrUQ_vU8VZ6-U";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

window.nookAuth = async function (mode, data) {
    try {
        if (mode === "signup") {
            const { data: result, error } =
                await supabaseClient.auth.signUp({
                    email: data.email,
                    password: data.password,
                    options: {
                        data: {
                            full_name: data.fullname,
                            username: data.username
                        }
                    }
                });

            if (error) {
                return {
                    ok: false,
                    message: error.message
                };
            }

            return {
                ok: true,
                message: result.user?.identities?.length === 0
                    ? "This email is already registered."
                    : "Account created! Check your email for verification."
            };
        }

        if (mode === "login") {
            const { data: result, error } =
                await supabaseClient.auth.signInWithPassword({
                    email: data.email,
                    password: data.password
                });

            if (error) {
                return {
                    ok: false,
                    message: error.message
                };
            }

            return {
                ok: true,
                message: "Login successful! Welcome back."
            };
        }

        return {
            ok: false,
            message: "Invalid authentication mode."
        };

    } catch (error) {
        console.error("Nook authentication error:", error);

        return {
            ok: false,
            message: "Unable to connect to Supabase. Check your project URL, API key and internet connection."
        };
    }
};
