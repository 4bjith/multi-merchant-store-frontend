interface Props {
    params: {
        shopSlug: string;
    };
}

export default function StorePage({ params }: Props){
    return (
        <div className="p-6">
            <h1 className="text-xl font-bold">
                Store: {params.shopSlug}
            </h1>
        </div>
    )
}