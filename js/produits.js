// =====================================================
// JANY'S WEAR
// CONNEXION SUPABASE
// =====================================================

const SUPABASE_URL =
    "https://jdwauvfkbacnuvobpurv.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_LhWGlRDMBZqDdIsu0CFUNQ_SC4LnSFZ";


// Création du client Supabase
const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


// =====================================================
// RÉCUPÉRER TOUS LES PRODUITS
// =====================================================

async function getProduits() {

    const {
        data,
        error
    } = await supabaseClient
        .from("produits")
        .select("*")
        .order("created_at", {
            ascending: false
        });


    if (error) {

        console.error(
            "Erreur Supabase :",
            error
        );

        return [];

    }


    return data || [];

}


// =====================================================
// RÉCUPÉRER UN PRODUIT
// =====================================================

async function getProduit(id) {

    const {
        data,
        error
    } = await supabaseClient
        .from("produits")
        .select("*")
        .eq("id", id)
        .single();


    if (error) {

        console.error(
            "Erreur récupération produit :",
            error
        );

        return null;

    }


    return data;

}